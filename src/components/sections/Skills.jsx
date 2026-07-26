import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { skillCategories } from '../../data/skills'
import { fadeUp, stagger, viewport } from '../../lib/motion'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The stack I build with."
          description="Grouped by where each tool actually shows up in a project."
        />

        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeUp}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 ease-product hover:border-border-hover"
            >
              <h3 className="mono-tag text-2xs uppercase text-ink-faint">
                {category.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-canvas px-2.5 py-1.5 text-sm text-ink-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
