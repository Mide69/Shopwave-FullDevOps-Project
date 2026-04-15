import { SQSClient, SendMessageCommand } from "@aws-sdk/client-sqs";

const sqs = new SQSClient({ region: process.env.AWS_REGION ?? "us-east-1" });

/** Publish an order lifecycle event to SQS for downstream consumers */
export async function publishOrderEvent(event) {
  await sqs.send(new SendMessageCommand({
    QueueUrl: process.env.SQS_ORDER_QUEUE_URL,
    MessageBody: JSON.stringify(event),
    MessageGroupId: event.orderId,
  }));
  console.log(JSON.stringify({ level: "info", service: "order-service", message: "Order event published", event, timestamp: new Date().toISOString() }));
}
