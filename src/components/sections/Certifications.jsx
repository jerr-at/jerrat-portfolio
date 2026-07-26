import { motion } from 'framer-motion'
import { Award, GraduationCap, Users } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { certifications, leadership, education } from '../../data/certifications'
import { fadeUp, stagger, viewport } from '../../lib/motion'

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading index="06" eyebrow="Certifications & Education" title="Credentials." />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid gap-4 sm:grid-cols-2"
          >
            {certifications.map((cert) => (
              <motion.div
                key={cert.id}
                variants={fadeUp}
                className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 ease-product hover:border-border-hover"
              >
                <Award size={18} strokeWidth={1.75} className="text-accent" />
                <h3 className="mt-4 font-display text-sm font-semibold text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
                <p className="mono-tag mt-3 text-2xs text-ink-faint">{cert.year}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="h-fit rounded-2xl border border-border bg-surface p-6"
          >
            <GraduationCap size={18} strokeWidth={1.75} className="text-accent" />
            <h3 className="mt-4 font-display text-base font-semibold text-ink">
              {education.degree}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">{education.institution}</p>
            <p className="mono-tag mt-3 text-2xs text-ink-faint">{education.period}</p>
            <p className="mt-3 text-sm text-ink-muted">{education.detail}</p>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-10 rounded-2xl border border-border bg-surface p-6"
        >
          <div className="mb-4 flex items-center gap-2 mono-tag text-2xs uppercase text-ink-faint">
            <Users size={14} className="text-accent" />
            Leadership & Involvement
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {leadership.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="text-sm text-ink-muted">{item.org}</p>
                </div>
                <span className="mono-tag whitespace-nowrap text-2xs text-ink-faint">
                  {item.period}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
