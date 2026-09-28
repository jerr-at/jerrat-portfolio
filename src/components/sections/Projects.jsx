import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { FeaturedProjectCard } from '../work/FeaturedProjectCard'
import { ProjectCard } from '../work/ProjectCard'
import { featuredProjects, otherProjects, projectFilters } from '../../data/projects'
import { stagger, viewport } from '../../lib/motion'

const chipBase =
  'inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors duration-200'
const chipIdle = 'border-border text-ink-muted hover:border-border-hover hover:text-ink'
const chipActive = 'border-accent/40 bg-accent-dim text-accent'

export function Projects() {
  const [filter, setFilter] = useState('All')

  const matches = (p) => filter === 'All' || p.categories.includes(filter)
  const featured = useMemo(() => featuredProjects.filter(matches), [filter]) // eslint-disable-line react-hooks/exhaustive-deps
  const others = useMemo(() => otherProjects.filter(matches), [filter]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="projects" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Things I've built."
          description="AI/ML systems, cybersecurity tools, and full-stack apps — real problems, shipped code."
        />

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`${chipBase} ${filter === f ? chipActive : chipIdle}`}
            >
              {f}
            </button>
          ))}
          <a href="#uiux" className={`${chipBase} ${chipIdle}`}>
            UI/UX
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>

        <div key={filter}>
          {featured.length > 0 && (
            <div className="flex flex-col gap-5">
              {featured.map((project, i) => (
                <FeaturedProjectCard key={project.slug} project={project} index={i + 1} />
              ))}
            </div>
          )}

          {others.length > 0 && (
            <>
              <h3 className="mb-6 mt-20 font-display text-lg font-semibold text-ink">
                {featured.length > 0 ? 'Other projects' : 'Projects'}
              </h3>
              <motion.div
                variants={stagger(0.06)}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {others.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
