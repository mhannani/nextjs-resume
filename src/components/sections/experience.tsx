'use client'

import { Experience as ExperienceType } from '@/types/resume'
import type { Locale } from '@/lib/i18n/config'
import { getTranslations } from '@/lib/i18n/translations'

interface ExperienceProps {
  experience: ExperienceType[]
  locale: Locale
}

export function Experience({ experience, locale }: ExperienceProps) {
  const t = getTranslations(locale)

  return (
    <section className="mb-6">
      <h2 style={{ fontSize: '1.5rem', borderBottom: '2px solid var(--resume-text)', paddingBottom: '0.1rem', lineHeight: '1.8rem', color: 'var(--resume-text)', marginBottom: '0.5rem' }}>
        {t.sections.experience}
      </h2>
      <div className="space-y-3">
        {experience.map((exp, expIndex) =>
          exp.Positions.map((position, posIndex) => (
            <div key={`${expIndex}-${posIndex}`} className="mb-4 resume-entry">
              <div className="flex justify-between items-center mb-1" style={{ height: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--resume-text)' }}>{position.Title}</h3>
                </div>
                <div className="text-right whitespace-nowrap ml-4">
                  <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--resume-text)' }}>{position.Date} | {position.location}</p>
                </div>
              </div>

              <div className="mb-1">
                <p style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--resume-text)' }}>{position.company}</p>
                {position.company_details && (
                  <p style={{ fontSize: '1.2rem', fontWeight: 'normal', color: 'var(--resume-muted)' }}>
                    {position.company_details}
                  </p>
                )}
              </div>

              <ul className="list-disc pl-5 space-y-1 mb-2" style={{ color: 'var(--resume-text)' }}>
                {position.Details.map((detail, detailIndex) => (
                  <li key={detailIndex}>
                    {detail}
                  </li>
                ))}
              </ul>

              {position.Badges.length > 0 && (
                <p className="mt-1 mb-2" style={{ fontSize: '1.15rem', color: 'var(--resume-muted)' }}>
                  <span style={{ fontWeight: 700 }}>{locale === 'de' ? 'Technologien' : 'Stack'}:</span> {position.Badges.join(', ')}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  )
}
