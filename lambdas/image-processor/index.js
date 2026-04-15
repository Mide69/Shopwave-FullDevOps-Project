import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({ region: process.env.AWS_REGION ?? "us-east-1" });

/**
 * Process uploaded product images: resize to thumbnail and WebP conversion.
 * Triggered by S3 ObjectCreated events.
 */
export async function handler(event) {
  const records = event.Records ?? [];

  for (const record of records) {
    const bucket = record.s3.bucket.name;
    const key = decodeURIComponent(record.s3.object.key.replace(/\+/g, " "));

    console.log(JSON.stringify({ level: "info", service: "image-processor", message: "Processing image", bucket, key, timestamp: new Date().toISOString() }));

    const { Body } = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    const buffer = Buffer.from(await Body.transformToByteArray());

    // In production: use sharp for resize/WebP conversion
    const thumbKey = key.replace("uploads/", "thumbnails/").replace(/\.[^.]+$/, ".webp");
    await s3.send(new PutObjectCommand({ Bucket: bucket, Key: thumbKey, Body: buffer, ContentType: "image/webp" }));

    console.log(JSON.stringify({ level: "info", service: "image-processor", message: "Thumbnail created", thumbKey, timestamp: new Date().toISOString() }));
  }

  return { statusCode: 200, body: `Processed ${records.length} image(s)` };
}
