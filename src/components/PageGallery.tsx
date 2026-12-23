import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface PageGalleryProps {
  pages: string[]
  title: string
  pdfUrl?: string
  link?: { href: string; label: string }
  /** Tailwind grid-cols classes for the thumbnail grid. */
  cols?: string
  /** Hide the page count and download/link row above the grid. */
  hideBar?: boolean
}

/** Thumbnail grid of document pages, with a zoomable lightbox (arrows, Esc). */
export function PageGallery({ pages, title, pdfUrl, link, cols = 'grid-cols-2 md:grid-cols-3', hideBar }: PageGalleryProps) {
  const [i, setI] = useState<number | null>(null)

  useEffect(() => {
    if (i === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopImmediatePropagation(); setI(null) }
      if (e.key === 'ArrowRight') setI((n) => (n === null ? n : Math.min(pages.length - 1, n + 1)))
      if (e.key === 'ArrowLeft') setI((n) => (n === null ? n : Math.max(0, n - 1)))
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [i, pages.length])

  return (
    <div>
      {!hideBar && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-[11px] uppercase tracking-[0.18em] text-bone-faint">
          <span>{pages.length} pages · tap to zoom</span>
          <span className="flex gap-5">
            {pdfUrl && <a href={pdfUrl} download className="hover:text-bone transition">Download PDF ↓</a>}
            {link && <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-bone transition">{link.label} →</a>}
          </span>
        </div>
      )}
      <ul className={['grid gap-3 md:gap-4', cols].join(' ')}>
        {pages.map((src, n) => (
          <li key={src}>
            <button
              onClick={() => setI(n)}
              className="group relative block w-full overflow-hidden rounded-lg border border-ink-3 bg-white transition duration-300 hover:-translate-y-1 hover:border-ember-low"
            >
              <img src={src} alt={`${title}, page ${n + 1}`} loading="lazy" className="w-full h-auto block" />
              <span className="absolute bottom-2 right-2 text-[10px] tracking-[0.15em] px-2 py-0.5 rounded-full bg-ink/80 text-bone-mute">{n + 1}</span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {i !== null && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setI(null)}
          >
            <img
              src={pages[i]}
              alt={`${title}, page ${i + 1}`}
              className="max-h-[92vh] max-w-full w-auto rounded-md shadow-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              aria-label="Previous page"
              disabled={i === 0}
              onClick={(e) => { e.stopPropagation(); setI(i - 1) }}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ink-2 border border-ink-3 text-xl disabled:opacity-25 hover:border-ember-low transition"
            >←</button>
            <button
              aria-label="Next page"
              disabled={i === pages.length - 1}
              onClick={(e) => { e.stopPropagation(); setI(i + 1) }}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ink-2 border border-ink-3 text-xl disabled:opacity-25 hover:border-ember-low transition"
            >→</button>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.2em] text-bone-faint">{i + 1} / {pages.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
