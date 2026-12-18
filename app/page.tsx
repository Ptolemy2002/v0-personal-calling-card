import { CardHeader } from '@/components/card-header'
import { Experience, Sidebar } from '@/components/card-sections'
import { profile } from '@/lib/profile'

export default function Page() {
  return (
    <main className="px-4 py-6 sm:py-10 print:p-0">
      <div className="mx-auto max-w-[860px] overflow-hidden rounded-md bg-card shadow-[0_1px_2px_rgba(60,51,136,.08),0_8px_30px_rgba(60,51,136,.08)] print:max-w-none print:rounded-none print:shadow-none">
        <CardHeader />
        <p className="text-pretty border-b px-5 py-6 text-[1.05rem] leading-relaxed sm:px-8">{profile.summary}</p>
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] resume-columns">
          <Sidebar />
          <Experience />
        </div>
      </div>
    </main>
  )
}
