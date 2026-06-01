import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'AutoCenter Palhoça - Mecânica Automotiva de Alta Tecnologia',
  description: 'Oficina mecânica especializada em veículos nacionais e importados no Centro de Palhoça, SC. Diagnóstico preciso, transparência e agilidade.',
  keywords: ["oficina mecânica Palhoça, auto reparo Palhoça, mecânica de carros importados, diagnóstico automotivo, Centro Palhoça SC, manutenção de carros"],
  openGraph: {
    "title": "AutoCenter Palhoça - Especialistas em Mecânica Automotiva",
    "description": "Oficina mecânica especializada em veículos nacionais e importados no Centro de Palhoça, SC. Diagnóstico preciso, transparência e agilidade.",
    "url": "/",
    "siteName": "AutoCenter Palhoça",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/close-up-car-engine_1170-1501.jpg",
        "alt": "Mecânica automotiva de alta tecnologia"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AutoCenter Palhoça - Mecânica Automotiva de Alta Tecnologia",
    "description": "Oficina mecânica especializada em veículos nacionais e importados no Centro de Palhoça, SC. Diagnóstico preciso, transparência e agilidade.",
    "images": [
      "http://img.b2bpic.net/free-photo/close-up-car-engine_1170-1501.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
