import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { Experience } from '@/components/sections/Experience'
import { Credentials } from '@/components/sections/Credentials'
import { Contact } from '@/components/sections/Contact'

import {
  personalInfo,
  socialLinks,
  resumePath,
  primaryDegree,
  primaryUniversity,
  aboutHighlights,
  focusAreas,
  projects,
  skills,
  skillCategories,
  experiences,
  research,
  education,
  achievements,
  certifications,
  competitiveProgramming,
  contactInfo,
} from '@/data/portfolio'

export default function HomePage() {
  return (
    <>
      <Hero
        personalInfo={personalInfo}
        socialLinks={socialLinks}
        resumePath={resumePath}
        degree={primaryDegree}
        university={primaryUniversity}
      />

      <About
        bio={personalInfo.bio}
        focusAreas={focusAreas}
        highlights={aboutHighlights}
        sectionNumber="01"
      />

      <Projects projects={projects} sectionNumber="02" />

      <Skills
        skills={skills}
        categories={skillCategories}
        sectionNumber="03"
      />

      <Experience
        experiences={experiences}
        research={research}
        sectionNumber="04"
      />

      <Credentials
        education={education}
        achievements={achievements}
        certifications={certifications}
        competitiveProgramming={competitiveProgramming}
        sectionNumber="05"
      />

      <Contact
        contactInfo={contactInfo}
        email={personalInfo.email}
        phone={personalInfo.phone}
        socialLinks={socialLinks}
        resumePath={resumePath}
        sectionNumber="06"
      />
    </>
  )
}
