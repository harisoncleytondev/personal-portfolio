import type { Metadata } from "next";
import { Toaster } from "sonner";
import { AppSettingsProvider } from "@/shared/contexts/app-settings-context";
import { QueryProvider } from "@/shared/providers/query-provider";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://harisoncleyton.tech";

export const metadata: Metadata = {
  title: {
    default: "Harison | Desenvolvedor",
    template: "%s | Harison",
  },
  description:
    "Harison é um desenvolvedor focado em criar soluções modernas, eficientes e bem estruturadas. Conheça seus projetos, experiências e formas de contato.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Harison | Desenvolvedor",
    description:
      "Portfólio profissional de Harison. Projetos, experiências e contato.",
    url: siteUrl,
    siteName: "Harison | Desenvolvedor",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Harison | Desenvolvedor",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harison | Desenvolvedor",
    description: "Portfólio profissional de Harison. Projetos e experiências.",
    images: ["/og.png"],
  },
  authors: [
    {
      name: "Harison Cleyton",
      url: "https://github.com/harisoncleytondev",
    },
  ],
  creator: "Harison Cleyton",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <AppSettingsProvider>
          <QueryProvider>
            <Toaster richColors position="top-right" />
            {children}
          </QueryProvider>
        </AppSettingsProvider>
      </body>
    </html>
  );
}
