import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { experience } from '../../data/experience'
import { fadeUp, stagger, viewport } from '../../lib/motion'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading index="05" eyebrow="Experience" title="Where I've worked and learned." />

        <motion.ol
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative flex flex-col gap-10 border-l border-border pl-8 sm:pl-10"
        >
          {experience.map((item) => (
            <motion.li key={item.id} variants={fadeUp} className="relative">
              <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-canvas bg-accent sm:-left-[calc(2.5rem+5px)]" />
              <div className="mono-tag mb-1 text-xs text-ink-faint">{item.period}</div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.role}
              </h3>
              <p className="text-sm font-medium text-ink-muted">
                {item.org}
                {item.location && (
                  <span className="text-ink-faint"> · {item.location}</span>
                )}
              </p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {item.points.map((point, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
