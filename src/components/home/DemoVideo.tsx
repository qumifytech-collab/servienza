import fs from 'node:fs'
import path from 'node:path'
import { Container, Eyebrow, H2 } from '@/components/ui'
import DemoVideoPlayer, { type DemoLang } from '@/components/home/DemoVideoPlayer'

/**
 * "See it in 30 seconds" — the product video, between the hero and the "Sound familiar" section,
 * with an English / Español switch when both cuts are present.
 *
 * Files live in public/video/, one set per language:
 *   servienza-30s-wide-<lang>.mp4    16:9 for tablet/desktop
 *   servienza-30s-phone-<lang>.mp4   9:16 for phones
 *   servienza-30s-wide-<lang>.jpg    poster frame
 *   servienza-30s-phone-<lang>.jpg   poster frame
 * where <lang> is `en` or `es`. A language appears in the switch only when all four of its files
 * exist; with only one language the switch is hidden; with none the whole section renders nothing,
 * so the page never ships a broken player.
 */
const DIR = path.join(process.cwd(), 'public', 'video')
const LANGS: DemoLang[] = ['en', 'es']

function available(): DemoLang[] {
  return LANGS.filter((l) =>
    ['wide.mp4', 'phone.mp4', 'wide.jpg', 'phone.jpg'].every((f) =>
      fs.existsSync(path.join(DIR, `servienza-30s-${f.replace('.', `-${l}.`)}`)),
    ),
  )
}

export default function DemoVideo() {
  const langs = available()
  if (langs.length === 0) return null
  return (
    <section className="border-b border-line bg-white py-16 sm:py-24">
      <Container className="flex flex-col items-center gap-8">
        <div className="flex max-w-[640px] flex-col items-center gap-3 text-center">
          <Eyebrow>See it in 30 seconds</Eyebrow>
          <H2>A stop, start to finish</H2>
          <p className="text-[17px] leading-relaxed text-muted">
            Schedule it, drive it, log it, invoice it, get paid — the whole visit, on the phone.
          </p>
        </div>
        <DemoVideoPlayer langs={langs} />
      </Container>
    </section>
  )
}
