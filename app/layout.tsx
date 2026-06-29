import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Halcyon Partners — Project Scoping",
  description:
    "Assess your plastic project against Verra's Plastic Waste Reduction Standard. Complete our confidential scoping questionnaire and receive a clear conformance report.",
  openGraph: {
    title: "Halcyon Partners — Project Scoping",
    description:
      "Clarity from complexity. Assess your plastic project against Verra's standard.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
