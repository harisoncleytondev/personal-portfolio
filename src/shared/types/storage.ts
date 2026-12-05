export interface StorageProvider {
  uploadBase64(base64: string, prefix: string): Promise<string>;
  getPresignedUrl(filename: string): Promise<string>;
  deleteFile(filename: string): Promise<void>;
}
