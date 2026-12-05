import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/infra/mail/mailer";
import { contactSchema } from "@/features/contact/schemas/contact.schema";

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dados de contato inválidos." },
        { status: 400 }
      );
    }

    await sendContactEmail(parsed.data);

    return NextResponse.json(
      { message: "Email enviado com sucesso" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Falha ao enviar o email" },
      { status: 500 }
    );
  }
}
