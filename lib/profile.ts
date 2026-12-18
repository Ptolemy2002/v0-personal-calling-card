export const profile = {
  name: 'Ptolemy Henson',
  title: 'AI Developer & Trainer',
  photo: null as string | null,
  resumePdf: '/resume.pdf',
  contact: [
    { label: 'tel', text: '317.970.3804', href: 'tel:+13179703804' },
    { label: 'mail', text: 'ptolemy@ptolemyhenson.com', href: 'mailto:ptolemy@ptolemyhenson.com' },
    { label: 'code', text: 'github.com/Ptolemy2002', href: 'https://github.com/Ptolemy2002' },
  ],
  summary:
    'I am a Purdue University Indianapolis graduate with a passion for programming and expressing myself creatively with computer projects.',
  education: [
    'Purdue University School of Engineering',
    'BS in Computer Information Technology',
    'AI Certificate from College of Science',
  ],
  skills: [
    'Frontend Web Development (TypeScript, React.js, HTML, SASS)',
    'REST API design and development (Flask, Express.js, MongoDB)',
    'Python and Java programming',
    'Cloud Platform Development (GCP)',
  ],
  achievements: [
    'Received Herbert Presidential Scholarship',
    'Part of Purdue Honors College Program',
    'CompTIA A+ and Network+ certifications (previously held)',
  ],
  volunteerism: {
    text: 'Founded and runs a non-profit STEM education focused organization targeting underrepresented minorities in schools, churches, and libraries. Services provided from 2016 to the present.',
    linkText: 'elhas.org',
    href: 'https://elhas.org',
  },
  experience: [
    {
      dates: 'JUNE 2025 – PRESENT',
      role: 'AI Trainer',
      org: 'DataAnnotation',
      text: 'Remotely working on a variety of tasks for AI training (text, audio, and video), including developing prompts, rating responses, and creating response rubrics.',
    },
    {
      dates: 'MARCH 2025 – MAY 2025',
      role: 'INDATA Intern',
      org: 'EasterSeals Crossroads',
      text: 'Working in-person directly with notebook and desktop devices performing standard tasks like OS setup and swapping out storage/memory.',
    },
    {
      dates: 'SEPTEMBER 2024 – MAY 2025',
      role: 'Data Miner',
      org: 'V2X',
      text: 'Working with V2X remotely via Purdue’s DataMining program on web design to integrate an LLM.',
    },
    {
      dates: 'JUNE 2022 – MARCH 2025',
      role: 'Frontline Support Center Consultant',
      org: 'Indiana University',
      text: 'Hybrid work with a customer support team, interacting directly with clients over the phone, over email, and through live chat.',
    },
    {
      dates: 'MAY 2022 – MAY 2023',
      role: 'Web Designer',
      org: 'Indiana University School of Dentistry',
      text: 'Remotely working on the IUSD website, performing maintenance and design adjustments.',
    },
    {
      dates: 'MAY 2022 – JUNE 2022',
      role: 'Intern',
      org: 'DirectEmployers Institute',
      text: 'Supporting initiatives to help high schoolers transition into careers, working on programs aimed at career readiness and job placement.',
    },
    {
      dates: 'JUNE 2021 – OCTOBER 2021',
      role: 'Independent Contractor',
      org: 'Inlentek',
      text: 'Working remotely on both front and back end for an educational course system.',
    },
  ],
}
