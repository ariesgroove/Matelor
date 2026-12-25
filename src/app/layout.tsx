import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matelor — Parfums d’auteur",
  description:
    "Découvrez les parfums Matelor : deux fragrances singulières, composées avec soin pour accompagner chaque instant.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
