import { motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import { Card } from '../ui/Card'
import { Badge, StatusBadge } from '../ui/Badge'
import { fadeUp, viewport } from '../../lib/motion'

export function ProjectCard({ project }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="h-full">
      <Card className="flex h-full flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-ink">
            {project.name}
          </h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <div className="mb-6 mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-auto">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              View repository
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-ink-faint">
              <Clock size={14} />
              Repository coming soon
            </span>
          )}
        </div>
      </Card>
    </motion.div>
  )
}
