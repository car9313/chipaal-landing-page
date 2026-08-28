import type {Metadata} from "next";
import {Baloo_2, Nunito_Sans} from 'next/font/google';
import {localeMetadata, resolveServerLocale} from "@/lib/locale/server/server-metadata";
import {LocaleProvider} from "@/components/locale/LocaleProvider";
import {SkipLink} from "@/components/locale/SkipLink";
import "./globals.css";

const baloo2 = Baloo_2({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-baloo2',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-nunitoSans',
});

export async function generateMetadata(): Promise<Metadata> {
    const meta = await localeMetadata();

    return {
        title: meta.title,
        description: meta.description,
        icons: {
            icon: [
                {url: '/favicon/favicon.ico', sizes: 'any'},
                {url: '/favicon/favicon.svg', type: 'image/svg+xml'},
                {url: '/favicon/favicon-96x96.png', sizes: '96x96'},
            ],
            apple: [
                {url: '/favicon/apple-touch-icon.png', sizes: '180x180'},
            ],
        },
        manifest: '/favicon/site.webmanifest',
    };
}

export default async function RootLayout({
                                             children,
                                         }: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = await resolveServerLocale();

    return (
        <html
            lang={locale}
            className={`${baloo2.variable} ${nunitoSans.variable} h-full antialiased`}
        >
        <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <LocaleProvider>
            <SkipLink/>
            {children}
        </LocaleProvider>
        </body>
        </html>
    );
}
