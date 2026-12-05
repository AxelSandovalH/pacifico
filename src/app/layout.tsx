import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Jost } from "next/font/google";
import "./globals.css";
import { SplashScreen } from "@/components/layout/SplashScreen";
import { ChatFlotante } from "@/components/ui/ChatFlotante";

/** Texto corrido */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/** Titulares */
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

/** Lema de portada: geométrica ligera, en mayúsculas espaciadas */
const cover = Jost({
  variable: "--font-cover",
  subsets: ["latin"],
});

const title = "Pacífico — Software a la medida para negocios reales";
const description =
  "Desarrollo de software a la medida en Manzanillo, Colima. Diseñamos y construimos los sistemas que operan flotas, reservas, compras y equipos en campo.";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.somospacifico.tech"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Pacífico",
    type: "website",
    locale: "es_MX",
    url: "https://www.somospacifico.tech",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${interTight.variable} ${cover.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SplashScreen />
        {children}
        <ChatFlotante />
      </body>
    </html>
  );
}
