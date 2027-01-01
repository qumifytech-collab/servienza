import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource-variable/manrope'
import './globals.css'
import ChatLauncher from '@/components/ChatLauncher'
import MetaPixel from '@/components/MetaPixel'
import GoogleTagManager from '@/components/GoogleTagManager'
import StartFreeClickTracker from '@/components/StartFreeClickTracker'
import PostHog from '@/components/PostHog'
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site'
import { jsonLdString, organizationJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Scheduling, estimates & invoicing for small service businesses`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, type: 'website', images: ['/og-image2.png'] },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#059669', width: 'device-width', initialScale: 1 }

// Support / sales chat. Same Crisp website as the app, so prospects and customers land in one
// inbox. Off unless NEXT_PUBLIC_CRISP_WEBSITE_ID is set, so local dev and previews stay quiet.
const CRISP_WEBSITE_ID = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd()) }} />
        {children}
        {CRISP_WEBSITE_ID && (
          <Script id="crisp-chat" strategy="afterInteractive">
            {`
              window.$crisp = window.$crisp || [];
              window.CRISP_WEBSITE_ID = ${JSON.stringify(CRISP_WEBSITE_ID)};
              window.$crisp.push(["do", "chat:hide"]);
              window.$crisp.push(["on", "chat:closed", function () { window.$crisp.push(["do", "chat:hide"]); }]);
              window.$crisp.push(["set", "session:data", [[["platform", "marketing"]]]]);
              window.$crisp.push(["set", "session:segments", [["prospect"]]]);
              (function () {
                var s = document.createElement("script");
                s.src = "https://client.crisp.chat/l.js";
                s.async = true;
                document.head.appendChild(s);
              })();
            `}
          </Script>
        )}
        {CRISP_WEBSITE_ID && <ChatLauncher />}
        {/* Vercel Web Analytics: page views only, no cookies, no cross-site identifier. Collects only on Vercel deployments. */}
        <Analytics />
        {/* Meta Pixel for ad measurement: runs on the live site only, never in dev or previews. Disclosed in /privacy section 7 and the footer notice. */}
        <MetaPixel />
        {/* Google Tag Manager for Google Ads measurement: same rules as the pixel (live site only, opt-out honoured). */}
        <GoogleTagManager />
        {/* Tells the container when a link to the sign-up page is clicked, on any page. Name-only event; same opt-out rules. */}
        <StartFreeClickTracker />
        {/* PostHog website analytics (page views and clicks): same rules again. Live site only, opt-out honoured, no session recording. */}
        <PostHog />
      </body>
    </html>
  )
}
