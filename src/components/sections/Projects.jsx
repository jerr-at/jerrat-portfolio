import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { FeaturedProjectCard } from '../work/FeaturedProjectCard'
import { ProjectCard } from '../work/ProjectCard'
import { featuredProjects, otherProjects } from '../../data/projects'
import { stagger, viewport } from '../../lib/motion'

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Things I've built."
          description="A mix of backend-heavy systems, ML tools, and full-stack apps — real problems, shipped code."
        />

        <div className="flex flex-col gap-5">
          {featuredProjects.map((project, i) => (
            <FeaturedProjectCard key={project.slug} project={project} index={i + 1} />
          ))}
        </div>

        <h3 className="mb-6 mt-20 font-display text-lg font-semibold text-ink">
          Other projects
        </h3>
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
