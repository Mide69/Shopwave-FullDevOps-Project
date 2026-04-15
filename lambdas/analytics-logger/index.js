import { FirehoseClient, PutRecordCommand } from "@aws-sdk/client-firehose";

const firehose = new FirehoseClient({ region: process.env.AWS_REGION ?? "us-east-1" });

/**
 * Log analytics events to Kinesis Firehose → S3 → Athena.
 * Triggered by SQS analytics queue.
 */
export async function handler(event) {
  const records = event.Records ?? [];

  for (const record of records) {
    const payload = JSON.parse(record.body);
    const logEntry = { ...payload, processedAt: new Date().toISOString() };

    await firehose.send(new PutRecordCommand({
      DeliveryStreamName: process.env.FIREHOSE_STREAM_NAME ?? "shopwave-analytics",
      Record: { Data: Buffer.from(JSON.stringify(logEntry) + "\n") },
    }));

    console.log(JSON.stringify({ level: "info", service: "analytics-logger", message: "Event logged", type: payload.type, timestamp: new Date().toISOString() }));
  }

  return { batchItemFailures: [] };
}
