import type { Metadata, Viewport } from "next"
import { Figtree, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { TrainingProvider } from "@/hooks/use-training-store"
import { cn } from "@/lib/utils"
import "./globals.css"

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Iron Sheet — Minimalistic Strength Programs",
  description:
    "Minimalistic Weightlifting & Powerlifting 1RM program sheet for iOS, Android, and Web.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Iron Sheet",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        figtree.variable
      )}
    >
      <body className="min-h-dvh bg-background text-foreground">
        <ThemeProvider>
          <TrainingProvider>{children}</TrainingProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
