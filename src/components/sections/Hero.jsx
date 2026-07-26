import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '../ui/Button'
import { profile, socials } from '../../data/profiles'
import { fadeUp, stagger } from '../../lib/motion'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Ambient background: faint grid + soft accent glow, purely decorative */}
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[length:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <motion.div
        variants={stagger()}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-content px-5 py-24 sm:px-8"
      >
        <motion.div
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 mono-tag text-2xs text-ink-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          Open to Software Engineering roles
        </motion.div>

        <motion.p variants={fadeUp} className="mono-tag text-sm text-ink-faint">
          {"Hi, I'm"}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink text-balance sm:text-6xl"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          variants={fadeUp}
          className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 mono-tag text-sm text-ink-muted sm:text-base"
        >
          {profile.roles.map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              {i > 0 && <span className="text-border-hover">/</span>}
              {role}
            </span>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
        >
          {profile.summary}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
          <Button href={profile.resumeUrl} icon={ArrowUpRight}>
            Resume
          </Button>
          <Button href={socials.github} variant="secondary" icon={Github} iconPosition="left">
            GitHub
          </Button>
          <Button href={socials.linkedin} variant="secondary" icon={Linkedin} iconPosition="left">
            LinkedIn
          </Button>
          <Button href="#contact" variant="ghost" icon={Mail} iconPosition="left" external={false}>
            Contact
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
