import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { DesignCard } from '../work/DesignCard'
import { uiuxProjects } from '../../data/uiux'
import { stagger, viewport } from '../../lib/motion'

export function UIUXWork() {
  return (
    <section id="uiux" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="UI/UX"
          title="Design work."
          description="Interfaces designed in Figma before a single component was built — the other half of how I build products."
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {uiuxProjects.map((project) => (
            <DesignCard key={project.slug} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
