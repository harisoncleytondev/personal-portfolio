import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { AppSettingsProvider } from "@/shared/contexts/app-settings-context";
import { QueryProvider } from "@/shared/providers/query-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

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
    <html
      lang="pt-br"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#08080e] text-[#e8e8ed] font-sans antialiased selection:bg-[#7c3aed]/30 selection:text-[#e8e8ed]">
        <AppSettingsProvider>
          <QueryProvider>
            <Toaster
              richColors
              theme="dark"
              position="top-right"
              toastOptions={{
                style: {
                  background: "#0f0f1a",
                  border: "1px solid #26263a",
                  color: "#e8e8ed",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "12px",
                },
              }}
            />
            {children}
          </QueryProvider>
        </AppSettingsProvider>
      </body>
    </html>
  );
}
