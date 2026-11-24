import type { Metadata } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import "@/app/globals.css";
import ContactSection from "@/components/pages/ContactSection";
import { headers, cookies } from "next/headers";
import "highlight.js/styles/github-dark.css";
const serif = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Najmul Huda — Developer & Problem Solver",
    template: "%s | Najmul Huda",
  },
  description:
    "MERN-stack developer and Problem Solver building fast, reliable web apps with Next.js and TypeScript, and solving algorithmic problems on Codeforces and LeetCode.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Najmul Huda",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const theme = (cookieStore.get("portfolio-theme")?.value as "dark" | "light") || "dark";

  return (
    <html lang="en" data-theme={theme} className={theme} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('portfolio-theme');
                const theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                document.documentElement.setAttribute('data-theme', theme);
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={`${serif.variable} ${sans.variable} ${mono.variable} font-sans antialiased`}
      >
        <Toaster
          position="bottom-right"
          reverseOrder={false}
          toastOptions={{
            style: {
              background: "rgb(var(--surface))",
              color: "rgb(var(--text))",
              border: "1px solid rgb(var(--border))",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
            },
          }}
        />
        <ThemeProvider initialTheme={theme}>
          <Navbar />
          <main className="w-full max-w-[1180px] mx-auto px-5 sm:px-[6%]">
            {children}
            <ContactSection />
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
