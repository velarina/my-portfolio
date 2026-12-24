import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
  HeadBucketCommand,
  CreateBucketCommand,
  PutBucketPolicyCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { config } from './config.js';

export const s3 = new S3Client({
  region: 'us-east-1',
  endpoint: config.minio.endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId: config.minio.accessKey,
    secretAccessKey: config.minio.secretKey,
  },
});

export function publicObjectUrl(objectKey) {
  return `${config.minio.publicUrl}/${encodeURIComponent(objectKey).replace(/%2F/g, '/')}`;
}

export async function uploadObject(file) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const baseName = path
    .basename(file.originalname || 'file', ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  const stamp = crypto.randomBytes(4).toString('hex');
  const key = `${baseName || 'asset'}-${stamp}${ext}`;

  await s3.send(
    new PutObjectCommand({
      Bucket: config.minio.bucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype || 'application/octet-stream',
    }),
  );

  return {
    key,
    url: publicObjectUrl(key),
    size: file.size,
    contentType: file.mimetype,
  };
}

export async function deleteObject(key) {
  await s3.send(
    new DeleteObjectCommand({
      Bucket: config.minio.bucket,
      Key: key,
    }),
  );
}

export async function listObjects() {
  const res = await s3.send(
    new ListObjectsV2Command({
      Bucket: config.minio.bucket,
    }),
  );

  return (res.Contents || []).map((item) => ({
    key: item.Key,
    size: item.Size,
    lastModified: item.LastModified,
    url: publicObjectUrl(item.Key),
  }));
}

export async function ensureBucketAndSeed() {
  const bucket = config.minio.bucket;

  for (let attempt = 1; attempt <= 15; attempt++) {
    try {
      await s3.send(new HeadBucketCommand({ Bucket: bucket }));
      break;
    } catch (err) {
      const status = err?.$metadata?.httpStatusCode;
      if (status === 404 || err?.name === 'NotFound' || err?.name === 'NoSuchBucket') {
        await s3.send(new CreateBucketCommand({ Bucket: bucket }));
        break;
      }
      if (attempt === 15) throw err;
      console.log(`Waiting for MinIO (${attempt}/15)...`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  const publicPolicy = {
    Version: '2012-10-17',
    Statement: [
      {
        Effect: 'Allow',
        Principal: { AWS: ['*'] },
        Action: ['s3:GetObject'],
        Resource: [`arn:aws:s3:::${bucket}/*`],
      },
    ],
  };

  await s3.send(
    new PutBucketPolicyCommand({
      Bucket: bucket,
      Policy: JSON.stringify(publicPolicy),
    }),
  );

  const seedFiles = [
    {
      path: '/seed-images/portrait.jpg',
      key: 'portrait.jpg',
      contentType: 'image/jpeg',
    },
    {
      path: '/seed-assets/Velarina-Nurmalakana-CV.pdf',
      key: 'Velarina-Nurmalakana-CV.pdf',
      contentType: 'application/pdf',
    },
  ];

  for (const item of seedFiles) {
    try {
      await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: item.key }));
    } catch {
      try {
        const buf = await fs.readFile(item.path);
        await s3.send(
          new PutObjectCommand({
            Bucket: bucket,
            Key: item.key,
            Body: buf,
            ContentType: item.contentType,
          }),
        );
        console.log(`Seeded ${item.key} into MinIO.`);
      } catch {
        // Seed asset not mounted; skip silently
      }
    }
  }

  console.log(`MinIO bucket "${bucket}" ready.`);
}
