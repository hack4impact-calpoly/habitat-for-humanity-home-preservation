import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home Preservation | Habitat for Humanity SLO County",
  description: "Home Preservation inquiries for homeowners in San Luis Obispo County.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
