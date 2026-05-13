import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practica Props",
  description: "Practica simple de props tipadas con Next.js y TypeScript",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
