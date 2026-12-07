import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

/**
 * Renders a post body. Styled here rather than with a typography plugin so the article matches
 * the rest of the site (same tokens, same type scale) without another dependency.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => <h2 className="mt-12 text-[26px] font-extrabold leading-[1.15] tracking-[-0.6px] sm:text-[32px]">{children}</h2>,
        h3: ({ children }) => <h3 className="mt-8 text-[20px] font-extrabold leading-snug sm:text-[22px]">{children}</h3>,
        p: ({ children, node }) => {
          const onlyImage = node?.children?.length === 1 && (node.children[0] as { tagName?: string }).tagName === 'img'
          if (onlyImage) return <>{children}</>
          return <p className="mt-5 text-[17px] leading-[1.7] text-ink/85 sm:text-[18px]">{children}</p>
        },
        ul: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-[17px] leading-[1.65] text-ink/85 sm:text-[18px]">{children}</ul>,
        ol: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-[17px] leading-[1.65] text-ink/85 sm:text-[18px]">{children}</ol>,
        li: ({ children }) => <li className="pl-1">{children}</li>,
        strong: ({ children }) => <strong className="font-extrabold text-ink">{children}</strong>,
        blockquote: ({ children }) => (
          <blockquote className="mt-6 rounded-r-xl border-l-4 border-brand-500 bg-brand-50 px-5 py-4 text-[17px] leading-relaxed text-ink/85 [&>p]:mt-0">{children}</blockquote>
        ),
        hr: () => <hr className="my-10 border-line" />,
        code: ({ children }) => <code className="rounded bg-ground px-1.5 py-0.5 text-[15px] font-semibold text-ink">{children}</code>,
        pre: ({ children }) => <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-white p-4 text-[14px] leading-relaxed [&>code]:bg-transparent [&>code]:p-0">{children}</pre>,
        table: ({ children }) => (
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[520px] border-collapse text-[15px]">{children}</table>
          </div>
        ),
        thead: ({ children }) => <thead className="border-b border-line bg-ground">{children}</thead>,
        th: ({ children }) => <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.8px] text-faint">{children}</th>,
        td: ({ children }) => <td className="border-t border-line px-4 py-3 align-top text-ink/85">{children}</td>,
        // ![caption](/screens/x.jpg) → a bordered figure with the alt text as its caption.
        img: ({ src = '', alt = '' }) => (
          <figure className="my-8">
            <span
              className={
                /\/screens\/(mobile-|customer-)/.test(src)
                  ? 'mx-auto block max-w-[340px]' // phone mocks carry their own frame
                  : 'block overflow-hidden rounded-2xl border border-line bg-white shadow-float'
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} loading="lazy" className="block w-full" />
            </span>
            {alt && <figcaption className="mt-3 text-center text-[14px] text-faint">{alt}</figcaption>}
          </figure>
        ),
        // Markdown wraps a lone image in a <p>; unwrap it so <figure> is not inside <p>.
        a: ({ href = '', children }) => {
          const cls = 'font-semibold text-brand-700 underline decoration-brand-300 underline-offset-[3px] hover:text-brand-800'
          if (href.startsWith('/')) {
            return (
              <Link href={href} className={cls}>
                {children}
              </Link>
            )
          }
          return (
            <a href={href} className={cls} target="_blank" rel="noopener">
              {children}
            </a>
          )
        },
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
