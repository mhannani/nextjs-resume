'use client'

import { ContactInfo } from '@/types/resume'
import type { Locale } from '@/lib/i18n/config'
import { FaPhone, FaEnvelope, FaGithub, FaLinkedinIn, FaEarthAfrica, FaLocationDot } from 'react-icons/fa6'

interface ContactsProps {
  contacts: ContactInfo[]
  locale?: Locale
}

const iconMap: Record<string, any> = {
  'fas fa-phone': FaPhone,
  'fa-solid fa-envelope': FaEnvelope,
  'fab fa-github': FaGithub,
  'fa-brands fa-linkedin-in': FaLinkedinIn,
  'fa-solid fa-earth-africa': FaEarthAfrica,
  'fa-solid fa-location-dot': FaLocationDot,
}

export function Contacts({ contacts, locale = 'en' }: ContactsProps) {
  const de = locale === 'de'
  const hasLocation = contacts.some((c) => c.Title === 'Location')
  const items: { Icon: any; text: string; url?: string }[] = contacts.map((c) => ({
    Icon: iconMap[c.Icon] || FaEnvelope,
    text: c.Info,
    url: c.Url,
  }))
  if (!hasLocation) items.push({ Icon: FaLocationDot, text: de ? 'Deutschland' : 'Germany' })

  return (
    <div className="flex flex-nowrap justify-center items-center whitespace-nowrap" style={{ fontSize: '1.15rem', lineHeight: '2.6rem', columnGap: '0.35rem', color: 'var(--resume-text)', marginBottom: '1rem' }}>
      {items.map((item, index) => {
        const content = (
          <span className="inline-flex items-center" style={{ gap: '0.3rem' }}>
            <item.Icon aria-hidden="true" style={{ fontSize: '1.1rem', color: 'var(--resume-text)' }} />
            <span>{item.text}</span>
          </span>
        )
        return (
          <span key={index} className="inline-flex items-center" style={{ gap: '0.35rem' }}>
            {index > 0 && <span style={{ color: 'var(--resume-muted)' }}>|</span>}
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">{content}</a>
            ) : content}
          </span>
        )
      })}
    </div>
  )
}
