import { SQSClient, ReceiveMessageCommand, DeleteMessageCommand } from "@aws-sdk/client-sqs";
import { sendEmail } from "../senders/emailSender.js";
import { sendSms } from "../senders/smsSender.js";

const sqs = new SQSClient({ region: process.env.AWS_REGION ?? "us-east-1" });
const QUEUE_URL = process.env.SQS_NOTIFICATION_QUEUE_URL;

/** Long-poll SQS queue and dispatch notifications based on event type */
export async function startConsumer() {
  console.log(JSON.stringify({ level: "info", service: "notification-service", message: "SQS consumer started", timestamp: new Date().toISOString() }));

  while (true) {
    try {
      const { Messages = [] } = await sqs.send(new ReceiveMessageCommand({
        QueueUrl: QUEUE_URL,
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 20,
      }));

      for (const msg of Messages) {
        const event = JSON.parse(msg.Body);
        await dispatch(event);
        await sqs.send(new DeleteMessageCommand({ QueueUrl: QUEUE_URL, ReceiptHandle: msg.ReceiptHandle }));
      }
    } catch (err) {
      console.error(JSON.stringify({ level: "error", service: "notification-service", message: err.message, timestamp: new Date().toISOString() }));
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}

/** Route event to the correct notification sender */
async function dispatch(event) {
  if (event.type === "ORDER_CREATED") await sendEmail({ to: event.email, template: "orderConfirmation", data: event });
  if (event.type === "ORDER_SHIPPED") await sendSms({ to: event.phone, message: `Your order ${event.orderId} has shipped!` });
}
