import Link from 'next/link'
import { FaArrowDown } from 'react-icons/fa6'
import type { Locale } from '@/lib/i18n/config'

interface PageToolbarProps {
  currentLocale: Locale
}

/**
 * Header strip rendered above the resume card: language switcher (EN / DE)
 * and the PDF download. Hidden in print via `no-print`, so it never appears
 * in the PDF itself.
 *
 * The PDF is a static file in public/, made locally by `npm run pdf`.
 */
export function PageToolbar({ currentLocale }: PageToolbarProps) {
  const linkBase =
    'inline-flex items-center gap-1.5 text-[1.25rem] tracking-wide uppercase transition-opacity duration-150 hover:opacity-100'

  return (
    <div className="no-print w-full flex justify-center pt-6">
      <div
        className="w-[80rem] mx-auto px-12 flex items-center justify-between text-sm"
        style={{ color: 'var(--resume-text)' }}
      >
        <div className="flex items-center gap-3" style={{ opacity: 0.7 }}>
          <Link href="/en" className={linkBase} style={{ opacity: currentLocale === 'en' ? 1 : 0.5 }}>
            EN
          </Link>
          <span style={{ opacity: 0.35 }}>/</span>
          <Link href="/de" className={linkBase} style={{ opacity: currentLocale === 'de' ? 1 : 0.5 }}>
            DE
          </Link>
        </div>

        <a
          href={`/Mohamed_HANNANI_CV_${currentLocale}.pdf`}
          download
          className={linkBase}
          style={{ opacity: 0.85 }}
        >
          Download PDF
          <FaArrowDown style={{ fontSize: '0.85rem' }} />
        </a>
      </div>
    </div>
  )
}
