import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = `${origin}/images/consultorio.jpg`;

  return {
    metadataBase: new URL(origin),
    title: "Clínica Lumea | Odontologia para toda a família em Santos",
    description:
      "Prevenção, estética, ortodontia e reabilitação com atendimento odontológico claro e acolhedor em Santos.",
    authors: [{ name: "Vitor Mendonça", url: "https://mendoncavitor.com.br" }],
    alternates: { canonical: origin },
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: origin,
      title: "Clínica Lumea — cuidado odontológico para toda a família",
      description: "Prevenção, estética, ortodontia e reabilitação com atendimento claro e acolhedor em Santos.",
      siteName: "Clínica Lumea",
      images: [{ url: socialImage, width: 1600, height: 1067, alt: "Consultório da Clínica Lumea" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Clínica Lumea — odontologia para toda a família",
      description: "Cuidado odontológico claro e acolhedor em Santos.",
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
