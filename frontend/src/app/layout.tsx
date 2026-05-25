"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../theme/theme';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';
import { usePathname } from 'next/navigation';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login' || pathname === '/';

  return (
    <html lang="pt-BR">
      <head>
        <title>Ronda ON - Inteligência Operacional</title>
        <meta name="description" content="Plataforma premium de gestão operacional de rondas inteligentes." />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F5F6FA] text-[#1C1D21]`}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {isLoginPage ? (
            <main className="min-h-screen w-full flex">
              {children}
            </main>
          ) : (
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 flex flex-col md:pl-[88px] lg:pl-[280px] transition-all duration-300">
                <Header />
                <main className="flex-1 p-6 md:p-8 w-full max-w-7xl mx-auto">
                  {children}
                </main>
              </div>
            </div>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
