import { NextResponse } from "next/server";
import { storageProvider } from "@/infra/storage/minio";
import { getCvSettingsService } from "@/features/settings/services/settings.service";

const MAX_STORAGE_KEY_LENGTH = 200;

export async function GET() {
  try {
    const settings = await getCvSettingsService();

    if (!settings?.cv) {
      return new NextResponse("Currículo não encontrado", { status: 404 });
    }

    if (settings.cv.length < MAX_STORAGE_KEY_LENGTH) {
      const url = await storageProvider.getPresignedUrl(settings.cv);
      return NextResponse.redirect(url);
    }

    const pdfBuffer = Buffer.from(settings.cv, "base64");

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Harison_Cleyton_CV.pdf"',
      },
    });
  } catch (error) {
    console.error("Failed to download CV:", error);
    return new NextResponse("Erro interno", { status: 500 });
  }
}
