import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { getSeoSettingsService } from "@/features/settings/services/settings.service";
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

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettingsService();
  const resolvedOgImage = seo.ogImageUrl || "/og.png";

  return {
    title: {
      default: seo.siteTitle,
      template: `%s | ${seo.authorName}`,
    },
    description: seo.siteDescription,
    keywords: seo.keywords.length > 0 ? seo.keywords : undefined,
    metadataBase: new URL(seo.siteUrl),
    alternates: {
      canonical: seo.siteUrl,
    },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      url: seo.siteUrl,
      siteName: seo.siteTitle,
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: seo.ogTitle,
        },
      ],
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
      creator: seo.twitterHandle || undefined,
      images: [resolvedOgImage],
    },
    authors: [
      {
        name: seo.authorName,
        url: seo.github || seo.siteUrl,
      },
    ],
    creator: seo.authorName,
    robots: {
      index: seo.robotsIndex,
      follow: seo.robotsFollow,
      googleBot: {
        index: seo.robotsIndex,
        follow: seo.robotsFollow,
      },
    },
    verification: seo.googleVerification
      ? { google: seo.googleVerification }
      : undefined,
  };
}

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
