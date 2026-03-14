import Head from 'next/head'
import dynamic from 'next/dynamic'
import { SEO } from '@/config/personal'
import Navbar from '@/components/ui/Navbar'
import {
  AboutSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  PublicationsSection,
  EducationSection,
  CertificationsSection,
  ContactSection,
} from '@/components/sections/AllSections'

// Hero uses Three.js — load only on client
const HeroSection = dynamic(() => import('@/components/sections/HeroSection'), { ssr: false })

export default function Home() {
  return (
    <>
      <Head>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <meta name="keywords" content={SEO.keywords} />
        <meta name="author" content={SEO.author} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <meta property="og:url" content={SEO.url} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <PublicationsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </>
  )
}
