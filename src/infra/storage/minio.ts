import { Client } from "minio";
import type { StorageProvider } from "@/shared/types/storage";

const MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "application/pdf": "pdf",
};

const PRESIGNED_TTL_SECONDS = 60 * 60;

function detectMime(base64: string): string {
  const buf = Buffer.from(base64.slice(0, 8), "base64");
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return "image/gif";
  if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46) return "image/webp";
  if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) return "application/pdf";
  return "image/png";
}

class MinioStorageProvider implements StorageProvider {
  private client: Client | null = null;
  private bucketVerified = false;

  private get bucket(): string {
    return process.env.MINIO_BUCKET || "portfolio";
  }

  private getClient(): Client {
    if (this.client) return this.client;

    const rawUrl = process.env.MINIO_SERVER_URL;
    const accessKey = process.env.MINIO_ROOT_USER;
    const secretKey = process.env.MINIO_ROOT_PASSWORD;

    if (!rawUrl || !accessKey || !secretKey) {
      throw new Error("MinIO storage environment variables are not configured.");
    }

    const serverUrl = new URL(rawUrl);
    this.client = new Client({
      endPoint: serverUrl.hostname,
      port: Number(serverUrl.port) || (serverUrl.protocol === "https:" ? 443 : 80),
      useSSL: serverUrl.protocol === "https:",
      accessKey,
      secretKey,
    });

    return this.client;
  }

  private async ensureBucket(): Promise<void> {
    if (this.bucketVerified) return;
    const client = this.getClient();
    const exists = await client.bucketExists(this.bucket);
    if (!exists) {
      await client.makeBucket(this.bucket);
    }
    this.bucketVerified = true;
  }

  async uploadBase64(base64: string, prefix: string): Promise<string> {
    const mime = detectMime(base64);
    const ext = MIME_TO_EXT[mime] || "bin";
    const buffer = Buffer.from(base64, "base64");
    const filename = `${Date.now()}-${prefix}.${ext}`;

    await this.ensureBucket();
    await this.getClient().putObject(this.bucket, filename, buffer, buffer.length, {
      "Content-Type": mime,
    });

    return filename;
  }

  async getPresignedUrl(filename: string): Promise<string> {
    return this.getClient().presignedGetObject(this.bucket, filename, PRESIGNED_TTL_SECONDS);
  }

  async deleteFile(filename: string): Promise<void> {
    await this.getClient().removeObject(this.bucket, filename);
  }
}

export const storageProvider: StorageProvider = new MinioStorageProvider();
