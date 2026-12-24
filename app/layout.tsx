import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import "../design-system/experience.css";
export const metadata: Metadata = {
  title: "MarTwin | Technology with purpose",
  description: "Diseñamos soluciones digitales inteligentes, confiables y preparadas para evolucionar. Ingeniería de software, QA, automatización e IA.",
  icons: { icon: [{url:"/favicon.ico",sizes:"any"},{url:"/brand/martwin-favicon.svg",type:"image/svg+xml",sizes:"any"},{url:"/brand/favicon-32.png",type:"image/png",sizes:"32x32"}], apple: [{url:"/brand/apple-touch-icon.png",sizes:"180x180"}] },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="es"><body>{children}</body></html>;
}
