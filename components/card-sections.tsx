import { profile } from '@/lib/profile'

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2.5 w-fit border-b-2 border-accent pb-1.5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-primary">
      {children}
    </h2>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Sidebar() {
  return (
    <aside className="flex flex-col gap-6 px-5 pb-8 pt-6 sm:px-8 md:border-r print:border-r">
      <section>
        <SectionTitle>Education</SectionTitle>
        <BulletList items={profile.education} />
      </section>
      <section>
        <SectionTitle>Skills</SectionTitle>
        <BulletList items={profile.skills} />
      </section>
      <section>
        <SectionTitle>Achievements</SectionTitle>
        <BulletList items={profile.achievements} />
      </section>
      <section className="flex flex-col gap-1.5">
        <SectionTitle>Volunteerism</SectionTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">{profile.volunteerism.text}</p>
        <a
          href={profile.volunteerism.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-sm font-semibold text-primary hover:underline focus-visible:underline"
        >
          {profile.volunteerism.linkText}
        </a>
      </section>
    </aside>
  )
}

export function Experience() {
  return (
    <section className="px-5 pb-8 pt-6 sm:px-8">
      <SectionTitle>Experience</SectionTitle>
      <div className="flex flex-col divide-y">
        {profile.experience.map((job) => (
          <article key={`${job.org}-${job.dates}`} className="flex flex-col gap-1 py-3 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="font-semibold">
                {job.role} · <span className="font-medium text-primary">{job.org}</span>
              </h3>
              <span className="whitespace-nowrap font-mono text-[0.72rem] tracking-wider text-muted-foreground">
                {job.dates}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{job.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
