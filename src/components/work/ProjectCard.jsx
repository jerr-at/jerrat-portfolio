import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Trophy } from 'lucide-react'
import { Card } from '../ui/Card'
import { Badge, StatusBadge } from '../ui/Badge'
import { fadeUp, viewport } from '../../lib/motion'

export function ProjectCard({ project }) {
  const categoryLabel = project.categoryLabel || project.categories.join(' / ')

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="h-full">
      <Card className="flex h-full flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="min-w-0 font-display text-base font-semibold text-ink">
            {project.name}
          </h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="mono-tag mb-2 text-2xs uppercase text-ink-faint">{categoryLabel}</p>

        {project.achievement && (
          <Badge tone="accent" className="mb-3 w-fit gap-1.5">
            <Trophy size={12} aria-hidden="true" />
            {project.achievement}
          </Badge>
        )}

        <p className="text-sm leading-relaxed text-ink-muted">{project.description}</p>

        <div className="mb-6 mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        {(project.github || project.demo) && (
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <Github size={15} aria-hidden="true" />
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                Live demo
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </Card>
    </motion.div>
  )
}
