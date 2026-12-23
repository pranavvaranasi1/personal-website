import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { articles, type Article } from '../data/articles'
import { Reveal } from '../components/Reveal'
import { Cover } from '../components/WritingCovers'
import { PageGallery } from '../components/PageGallery'

export function Writing() {
  const [open, setOpen] = useState<Article | null>(null)
  const sorted = useMemo(() => [...articles].sort((a, b) => b.date.localeCompare(a.date)), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <header className="gutter pt-10 md:pt-16 pb-10">
        <Reveal>
          <div className="text-[11px] uppercase tracking-[0.24em] text-bone-faint">Writing</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 font-display text-5xl md:text-8xl tracking-tight max-w-[18ch] text-balance leading-[0.96]">
            What I think about <span style={{ color: 'var(--color-ember)' }}>AI</span> and us.
          </h1>
        </Reveal>
      </header>

      <section className="gutter pb-24">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {sorted.map((a, i) => (
            <li key={a.slug}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Card article={a} onOpen={() => setOpen(a)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="gutter pt-8 pb-10 min-h-full"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={open.kind === 'pdf' ? 'max-w-5xl mx-auto' : 'max-w-[68ch] mx-auto'}>
                <button
                  onClick={() => setOpen(null)}
                  className="text-[11px] uppercase tracking-[0.2em] text-bone-faint hover:text-bone transition"
                >
                  ← Back · Esc
                </button>
                {open.kind !== 'pdf' && (
                  <div className="mt-8 aspect-[5/2] rounded-xl overflow-hidden border border-ink-3">
                    <Cover slug={open.slug} />
                  </div>
                )}
                <h2 className="mt-8 font-display text-4xl md:text-6xl tracking-tight leading-[1.02] text-balance">{open.title}</h2>
                <p className="mt-4 text-[16px] text-bone-mute leading-[1.6]">{open.subtitle}</p>
              </div>
              <Reader article={open} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Card({ article, onOpen }: { article: Article; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="group relative w-full h-full text-left rounded-xl overflow-hidden border border-ink-3 bg-ink-2 transition duration-500 hover:-translate-y-1 hover:border-ember-low flex flex-col"
      style={{ ['--tw-shadow' as string]: 'none' }}
    >
      <div className="relative overflow-hidden aspect-[16/9]">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
          {article.cover ? <img src={article.cover} alt="" loading="lazy" className="w-full h-full object-cover object-top" /> : <Cover slug={article.slug} />}
        </div>
      </div>
      <div className="p-5 md:p-6 flex-1">
        <h2 className="font-display tracking-tight leading-[1.08] transition-colors duration-300 group-hover:text-ember text-[24px] md:text-[26px]">
          {article.title}
        </h2>
      </div>
    </button>
  )
}

function Gallery({ article }: { article: Article }) {
  return (
    <div className="max-w-5xl mx-auto pt-8 pb-16">
      <PageGallery
        pages={article.pages ?? []}
        title={article.title}
        pdfUrl={article.pdfUrl}
        link={{ href: article.url, label: 'LinkedIn post' }}
      />
    </div>
  )
}

function Reader({ article }: { article: Article }) {
  if (article.kind === 'pdf' && article.pages) return <Gallery article={article} />
  // Render markdown-ish body. Supports ## headings, > pull quotes, *italic*, **bold**.
  const blocks = article.body.split('\n\n')
  return (
    <div className="pb-16 pt-4">
      {article.pull && (
        <div className="my-10 max-w-[68ch] mx-auto">
          <blockquote className="font-display text-[28px] md:text-[42px] leading-[1.15] tracking-tight text-bone text-pretty border-l-2 pl-6" style={{ borderColor: 'var(--color-ember)' }}>
            {article.pull}
          </blockquote>
        </div>
      )}
      <div className="max-w-[68ch] mx-auto" style={{ fontFamily: 'var(--font-display)' }}>
        {blocks.map((b, i) => {
          if (b.startsWith('## ')) {
            return (
              <h3 key={i} className="mt-12 mb-4 font-display text-[28px] md:text-[34px] tracking-tight" style={{ color: 'var(--color-ember)' }}>
                {b.slice(3)}
              </h3>
            )
          }
          if (b.startsWith('> ')) {
            return (
              <blockquote key={i} className="my-8 border-l-2 pl-5 font-display text-[22px] md:text-[26px] leading-[1.3] text-bone" style={{ borderColor: 'var(--color-ember)' }}>
                {b.slice(2)}
              </blockquote>
            )
          }
          // First paragraph: drop cap
          const isFirst = i === 0
          return (
            <p
              key={i}
              className={[
                'mb-6 text-[19px] md:text-[20px] leading-[1.7] text-bone-mute',
                isFirst ? 'first-letter:font-display first-letter:font-medium first-letter:text-[64px] first-letter:leading-[0.85] first-letter:float-left first-letter:pr-3 first-letter:pt-1 first-letter:text-ember' : '',
              ].join(' ')}
              dangerouslySetInnerHTML={{ __html: inline(b) }}
            />
          )
        })}
        {article.aiNote && (
          <p className="mt-12 text-[12px] italic text-bone-faint border-l-2 border-ink-3 pl-4 max-w-[60ch]" style={{ fontFamily: 'var(--font-sans)' }}>
            Author's note — {article.aiNote}
          </p>
        )}
        <div className="mt-8 pt-6 border-t border-ink-3 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-bone-faint" style={{ fontFamily: 'var(--font-sans)' }}>
          <span />
          <a href={article.url} target="_blank" rel="noreferrer" className="hover:text-bone transition">Original on Substack →</a>
        </div>
      </div>
    </div>
  )
}

function inline(s: string): string {
  // Escape HTML, then format **bold** and *italic*.
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color: var(--color-bone); font-weight: 600;">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
}
