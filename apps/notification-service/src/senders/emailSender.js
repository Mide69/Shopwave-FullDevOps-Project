import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const ses = new SESClient({ region: process.env.AWS_REGION ?? "us-east-1" });
const __dir = dirname(fileURLToPath(import.meta.url));

/** Send a templated HTML email via Amazon SES */
export async function sendEmail({ to, template, data }) {
  const html = readFileSync(join(__dir, `../templates/${template}.html`), "utf8")
    .replace(/\{\{(\w+)\}\}/g, (_, k) => data[k] ?? "");

  await ses.send(new SendEmailCommand({
    Source: process.env.SES_FROM_EMAIL,
    Destination: { ToAddresses: [to] },
    Message: {
      Subject: { Data: `ShopWave — ${template}` },
      Body: { Html: { Data: html } },
    },
  }));
  console.log(JSON.stringify({ level: "info", service: "notification-service", message: "Email sent", to, template, timestamp: new Date().toISOString() }));
}
