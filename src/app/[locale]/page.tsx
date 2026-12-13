import { getResumeData } from '@/data'
import { Header } from '@/components/sections/header'
import { Contacts } from '@/components/sections/contacts'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Education } from '@/components/sections/education'
import { Skills } from '@/components/sections/skills'
import { Languages } from '@/components/sections/languages'
import { PageToolbar } from '@/components/ui/page-toolbar'
import type { Locale } from '@/lib/i18n/config'
import { i18n } from '@/lib/i18n/config'
import { getTranslations } from '@/lib/i18n/translations'

// The site is a static export: only the locales listed here exist.
export const dynamicParams = false

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }))
}

export default async function Home({ params }: { params: { locale: Locale } }) {
  const locale = params.locale
  const resumeData = await getResumeData(locale)

  return (
    <main className="resume-page min-h-screen flex flex-col items-center pb-12">
      <PageToolbar currentLocale={locale} />

      <div
        className="content w-[80rem] min-h-[110rem] mx-auto mt-6 mb-4 py-16 transition-all duration-200 rounded-sm"
        style={{
          backgroundColor: 'var(--resume-bg)',
          boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.08)',
        }}
      >
        <div className="px-12 py-2">
          <Header basicInfo={resumeData.BasicInfo} />
          <Contacts contacts={resumeData.BasicInfo.Contacts} locale={locale} />
          {resumeData.Profile && (
            <section className="mb-6">
              <h2 style={{ fontSize: '1.5rem', borderBottom: '2px solid var(--resume-text)', paddingBottom: '0.1rem', lineHeight: '1.8rem', color: 'var(--resume-text)', marginBottom: '0.5rem' }}>
                {getTranslations(locale).sections.profile}
              </h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--resume-text)', lineHeight: '1.5' }}>
                {resumeData.Profile}
              </p>
            </section>
          )}
          <Experience experience={resumeData.Experience} locale={locale} />
          {resumeData.Projects && resumeData.Projects.length > 0 && (
            <Projects projects={resumeData.Projects} locale={locale} />
          )}
          <Education education={resumeData.Education} locale={locale} />
          <Skills skills={resumeData.Skills} locale={locale} />
          <Languages languages={resumeData.Languages} locale={locale} />
        </div>
      </div>
    </main>
  )
}
