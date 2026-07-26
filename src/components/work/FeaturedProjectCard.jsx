import { motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import { Card } from '../ui/Card'
import { Badge, StatusBadge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { fadeUp, viewport } from '../../lib/motion'

/**
 * Visual placeholder panel. Swap for an <img src="/src/assets/images/..." />
 * once real project screenshots are available — see README.
 */
function ProjectVisual({ index }) {
  return (
    <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-border bg-canvas bg-grid-faint bg-[length:28px_28px] sm:h-full">
      <span className="mono-tag select-none text-6xl font-semibold text-border-hover/60">
        {String(index).padStart(2, '0')}
      </span>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent" />
    </div>
  )
}

export function FeaturedProjectCard({ project, index }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
      <Card className="grid gap-6 p-5 sm:grid-cols-5 sm:gap-8 sm:p-8">
        <div className="sm:col-span-2">
          <ProjectVisual index={index} />
        </div>

        <div className="flex flex-col justify-between sm:col-span-3">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <StatusBadge status={project.status} />
              {project.tagline && (
                <span className="mono-tag text-2xs text-ink-faint">{project.tagline}</span>
              )}
            </div>
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              {project.name}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.github ? (
              <Button href={project.github} size="sm" variant="secondary" icon={ArrowUpRight}>
                GitHub
              </Button>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3.5 py-2 text-sm text-ink-faint">
                <Clock size={14} />
                Repository coming soon
              </span>
            )}
            {project.demo && (
              <Button href={project.demo} size="sm" variant="accent" icon={ArrowUpRight}>
                Live demo
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
