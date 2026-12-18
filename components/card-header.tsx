import { Download, UserRound } from 'lucide-react'
import { profile } from '@/lib/profile'

function Photo() {
  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={profile.name}
        className="size-20 shrink-0 rounded-full border-[3px] border-accent object-cover sm:size-28"
      />
    )
  }

  return (
    <div
      role="img"
      aria-label="Photo placeholder"
      className="print:hidden flex size-20 shrink-0 flex-col items-center justify-center gap-1 rounded-full border-[3px] border-accent bg-primary-foreground/10 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-primary-foreground/75 sm:size-28"
    >
      <UserRound className="size-8 opacity-80 sm:size-10" strokeWidth={1.5} aria-hidden="true" />
      <span>Photo</span>
    </div>
  )
}

export function CardHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-5 border-b-4 border-accent bg-primary px-5 pb-7 pt-9 text-primary-foreground sm:px-8">
      <div className="flex items-center gap-5">
        <Photo />
        <div>
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">{profile.title}</p>
        </div>
      </div>
      <div className="flex flex-col items-start gap-4">
      <ul aria-label="Contact" className="flex flex-col gap-1 font-mono text-sm">
        {profile.contact.map((item) => {
          const external = item.href.startsWith('http')
          return (
            <li key={item.label}>
              <span className="mr-2 opacity-65">{item.label}</span>
              <a
                href={item.href}
                className="border-b border-accent transition-colors hover:text-accent focus-visible:text-accent"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {item.text}
              </a>
            </li>
          )
        })}
      </ul>
      <a
        href={profile.resumePdf}
        download="Ptolemy-Henson-Resume.pdf"
        className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground print:hidden"
      >
        <Download className="size-4" aria-hidden="true" />
        Download PDF resume
      </a>
      </div>
    </header>
  )
}
