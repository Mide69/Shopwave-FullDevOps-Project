import { SQSClient, SendMessageCommand } from "@aws-sdk/client-sqs";

const sqs = new SQSClient({ region: process.env.AWS_REGION ?? "us-east-1" });

/**
 * Fan-out order events from EventBridge to downstream SQS queues.
 * Triggered by EventBridge rules on order state changes.
 */
export async function handler(event) {
  console.log(JSON.stringify({ level: "info", service: "order-events", message: "Received event", event, timestamp: new Date().toISOString() }));

  const targets = [
    process.env.SQS_NOTIFICATION_QUEUE_URL,
    process.env.SQS_ANALYTICS_QUEUE_URL,
  ].filter(Boolean);

  await Promise.all(
    targets.map((QueueUrl) =>
      sqs.send(new SendMessageCommand({ QueueUrl, MessageBody: JSON.stringify(event) }))
    )
  );

  return { statusCode: 200, body: `Fanned out to ${targets.length} queue(s)` };
}
