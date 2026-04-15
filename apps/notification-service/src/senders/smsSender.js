import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const sns = new SNSClient({ region: process.env.AWS_REGION ?? "us-east-1" });

/** Send an SMS notification via Amazon SNS */
export async function sendSms({ to, message }) {
  await sns.send(new PublishCommand({
    PhoneNumber: to,
    Message: message,
    MessageAttributes: { "AWS.SNS.SMS.SMSType": { DataType: "String", StringValue: "Transactional" } },
  }));
  console.log(JSON.stringify({ level: "info", service: "notification-service", message: "SMS sent", to, timestamp: new Date().toISOString() }));
}
