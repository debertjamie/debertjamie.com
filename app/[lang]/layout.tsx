import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Instrument_Sans } from "next/font/google";
import { I18nProvider } from "next-i18next/client";
import { getResources, getT } from "@/src/lib/i18n-server";
import i18nConfig from "../../i18n.config";
import { Header } from "@/src/components/header";
import { Sunlight } from "@/src/components/light/sunlight";
import { Footer } from "@/src/components/footer";
import { ThemeProvider } from "@/src/components/commons/theme-provider";

import "../globals.css";
import { Message } from "@/src/components/message";

// Chinese text uses the reader's own system font (see --font-sans in globals.css).
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getT("layout", { lng: lang });
  const ogImage = `https://debertjamie.com/${lang}/og`;

  return {
    metadataBase: new URL(`https://debertjamie.com/${lang}`),
    // No canonical here: every page inherits layout metadata, so a canonical
    // set here would mark all pages as copies of the homepage. Pages set
    // their own via `alternates()` from src/lib/seo.
    title: {
      default: t("metadata.title"),
      template: `%s | ${t("metadata.title")}`,
    },
    description: t("metadata.description"),
    openGraph: {
      title: {
        default: t("metadata.title"),
        template: `%s | ${t("metadata.title")}`,
      },
      description: t("metadata.description"),
      type: "website",
      url: `https://debertjamie.com/${lang}`,
      siteName: t("metadata.title"),
      locale: lang,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t("metadata.title"),
          type: "image/png",
        },
      ],
    },
    twitter: {
      title: {
        default: t("metadata.title"),
        template: `%s | ${t("metadata.title")}`,
      },
      description: t("metadata.description"),
      card: "summary_large_image",
      site: "@debertjamie",
      creator: "@debertjamie",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t("metadata.title"),
          type: "image/png",
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
    authors: [{ name: "Debert Jamie Chanderson", url: "/humans.txt" }],
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  // proxy.ts skips paths with a dot, so /foo.xml lands here as a language.
  if (!i18nConfig.supportedLngs.includes(lang)) notFound();

  const { i18n } = await getT();
  const resources = getResources(i18n);

  return (
    <html
      lang={lang}
      className={`${instrumentSans.variable} h-full overflow-x-hidden antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-clip text-lg flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Message />
          <I18nProvider
            language={lang}
            resources={resources}
            supportedLngs={i18nConfig.supportedLngs}
            defaultNS={i18nConfig.defaultNS}
            fallbackLng={i18nConfig.fallbackLng}
          >
            {/* Lets feed readers find the feed from any page. React moves it to <head>. */}
            <link rel="alternate" type="application/rss+xml" title="Debert Jamie" href="/feed.xml" />
            <Sunlight />
            <Header />
            <div className="mx-auto w-full max-w-306 flex-1">
              {children}
            </div>
            <Footer copyrightYear={new Date().getFullYear()} />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

// Matches the default --wall in each theme. Follows the OS setting, since the
// meta tag cannot see the in-page toggle.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eaf0e4" },
    { media: "(prefers-color-scheme: dark)", color: "#101815" },
  ],
};
