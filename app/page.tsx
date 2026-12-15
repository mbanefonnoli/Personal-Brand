import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Timeline from '@/components/Timeline'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { getProjects, getTimelineEntries, getSiteSettings } from '@/sanity/lib/queries'

// Fallback data — used when Sanity has no content yet
const fallbackProjects = [
  { _id: '1', title: "God's Coffee", description: 'Bilingual site for a specialty coffee shop in Bucharest — full menu, single-origin retail range, and visit details. Shipped for a real business and serving customers daily.', stack: ['Next.js', 'Tailwind CSS', 'Cloudflare'], status: 'live' as const, url: 'https://www.godscoffee.ro/', order: 1 },
  { _id: '2', title: 'Lab Result Interpreter', description: 'Upload a lab report — get a plain-language explanation of every result. Built for the 1 billion people who receive confusing medical data each year.', stack: ['Next.js', 'Claude API', 'Vercel'], status: 'live' as const, url: 'https://lab-buddy-woad.vercel.app/app', order: 2 },
  { _id: '3', title: 'Brain Health Ebook', description: "13-chapter science-backed guide to preventing Alzheimer's — built from AI-structured research and fully humanized for a general audience.", stack: ['Claude', 'Research synthesis', 'Gumroad'], status: 'in-review' as const, url: 'https://drive.google.com/drive/folders/13DlP17tlsdLFFnf0MOp808dMZH8s4Flk?usp=drive_link', order: 3 },
  { _id: '4', title: 'Social Media Content System', description: 'Multi-brand content tool with custom AI skills, brand discovery forms, and automated client briefs. Built for content agencies.', stack: ['React', 'Vercel', 'Claude API', 'Google Sheets'], status: 'deployed' as const, url: null, order: 4 },
  { _id: '5', title: 'AI Video Creation Workflow', description: 'Template-based system for creating satisfying build-from-scratch social media videos for small businesses using AI image generation.', stack: ['Kling AI', 'Prompt Engineering', 'CapCut'], status: 'in-use' as const, url: null, order: 5 },
  { _id: '6', title: 'Baby Gear Cleaning Service', description: 'Market research and launch strategy for a pickup and delivery baby gear cleaning service in Constanta, Romania. Market gap validated.', stack: ['Market Research', 'Google Forms', 'Facebook'], status: 'validating' as const, url: null, order: 6 },
]

const fallbackTimeline = [
  { _id: '1', role: 'MSc IT for Telecommunications', organization: 'Gheorghe Asachi University, Romania', period: '2021 – 2023', type: 'education' as const, order: 1 },
  { _id: '2', role: 'System Engineer', organization: 'Silicon Service, Iași, Romania', period: 'Jan 2022 – Dec 2022', type: 'work' as const, order: 2 },
  { _id: '3', role: 'Hardware Engineering Intern', organization: 'Vitesco Technologies, Iași, Romania', period: 'Jun 2020 – Jul 2020', type: 'work' as const, order: 3 },
  { _id: '4', role: 'IT Support Intern', organization: 'SCC, Iași, Romania', period: 'Jun 2018 – Aug 2018', type: 'work' as const, order: 4 },
  { _id: '5', role: 'IT Support Specialist', organization: 'Transmission Company of Nigeria, Abuja', period: 'Jan 2015 – Feb 2016', type: 'work' as const, order: 5 },
  { _id: '6', role: 'National Diploma, Computer Engineering', organization: 'Federal Polytechnic Nekede, Nigeria', period: '2013 – 2015', type: 'education' as const, order: 6 },
]

const fallbackSettings = {
  engineeringSkills: ['ESP32', 'Raspberry Pi', 'Arduino', 'PCB Design', 'LabVIEW', 'MATLAB', 'OrCAD', 'Proteus', 'C', 'C++', 'Embedded Systems', 'IoT', 'TCP/IP'],
  aiSoftwareSkills: ['Claude API', 'Prompt Engineering', 'Next.js', 'React', 'Python', 'Node.js', 'Tailwind CSS', 'Vercel', 'FastAPI', 'Git'],
  stats: [
    { value: '4+', label: 'Years engineering experience' },
    { value: '5+', label: 'AI products built' },
    { value: '2', label: 'Markets active' },
  ],
  email: 'mbanefonnoli@yahoo.com',
  linkedinUrl: 'https://linkedin.com/in/mbanefo-nnoli-598600126',
  location: 'Constanta, Romania · Open to remote EU',
  availabilityText: "I'm open to engineering roles, AI freelance projects, and product collaborations. Remote or Romania-based.",
}

export default async function Home() {
  const [sanityProjects, sanityTimeline, sanitySettings] = await Promise.all([
    getProjects().catch(() => []),
    getTimelineEntries().catch(() => []),
    getSiteSettings().catch(() => null),
  ])

  const projects = sanityProjects.length > 0 ? sanityProjects : fallbackProjects
  const timeline = sanityTimeline.length > 0 ? sanityTimeline : fallbackTimeline
  const settings = sanitySettings ?? fallbackSettings

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About stats={settings.stats} />
        <Skills
          engineering={settings.engineeringSkills ?? fallbackSettings.engineeringSkills}
          aiAndSoftware={settings.aiSoftwareSkills ?? fallbackSettings.aiSoftwareSkills}
        />
        <Projects projects={projects} />
        <Timeline entries={timeline} />
        <Contact
          contactInfo={{
            email: settings.email ?? fallbackSettings.email,
            linkedinUrl: settings.linkedinUrl ?? fallbackSettings.linkedinUrl,
            location: settings.location ?? fallbackSettings.location,
            availabilityText: settings.availabilityText ?? fallbackSettings.availabilityText,
          }}
        />
      </main>
      <Footer />
    </>
  )
}
