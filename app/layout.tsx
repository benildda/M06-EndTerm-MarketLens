import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// importamos los estilos globales que se aplican a todas las páginas
import "./globals.css";
import { AuthProvider } from "./AuthContext";
import Cabecera from "./Cabecera";

// configuramos las fuentes y sus variables css
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// definimos el título de la pestaña y la descripción de la aplicación
export const metadata: Metadata = {
  title: "MarketLens",
  description: "Aplicación de consulta y gestión de productos",
};

// el layout define la estructura común de todas las páginas
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        { /* compartimos el contexto de autenticación y los cambios de productos con toda la aplicación */ }
        <AuthProvider>
          { /* mostramos la cabecera común y el contenido de cada ruta mediante children */ }
          <Cabecera />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}

/* cgpt */
