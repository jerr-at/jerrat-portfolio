import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { profile, socials } from '../../data/profiles'
import { fadeUp, viewport } from '../../lib/motion'

export function Contact() {
  const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border py-24 sm:py-32"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's talk."
          description="Open to Software Engineering roles and internships — feel free to reach out via email or connect with me on LinkedIn."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="flex flex-wrap items-center gap-3"
        >
          <Button
            href={gmailCompose}
            icon={Mail}
            iconPosition="left"
          >
            Email me
          </Button>

          <Button
            href={socials.linkedin}
            variant="secondary"
            icon={Linkedin}
            iconPosition="left"
          >
            LinkedIn
          </Button>

          <Button
            href={socials.github}
            variant="secondary"
            icon={Github}
            iconPosition="left"
          >
            GitHub
          </Button>

          <Button
            href={profile.resumeUrl}
            variant="ghost"
            icon={ArrowUpRight}
          >
            Download Resume
          </Button>
        </motion.div>
      </div>
    </section>
  )
}