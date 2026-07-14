import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = `${origin}/og.png`;

  return {
    metadataBase: new URL(origin),
    title: "Clínica Lumea | Projeto conceitual odontológico",
    description:
      "Projeto conceitual de website minimalista para clínica odontológica familiar, com foco em conversão, WhatsApp e experiência móvel.",
    authors: [{ name: "Vitor Mendonça", url: "https://mendoncavitor.com.br" }],
    alternates: { canonical: origin },
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: origin,
      title: "Clínica Lumea — cuidado odontológico para toda a família",
      description: "Um projeto conceitual minimalista criado para clínicas odontológicas.",
      siteName: "Clínica Lumea",
      images: [{ url: socialImage, width: 1536, height: 896, alt: "Clínica Lumea — projeto conceitual" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Clínica Lumea — projeto conceitual",
      description: "Website minimalista criado para demonstrar conversão em clínicas odontológicas.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
