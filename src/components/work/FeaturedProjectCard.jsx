import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Github, Trophy } from 'lucide-react'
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
    <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-border bg-canvas bg-grid-faint bg-[length:28px_28px] sm:h-full sm:min-h-[12rem]">
      <span className="mono-tag select-none text-6xl font-semibold text-border-hover/60">
        {String(index).padStart(2, '0')}
      </span>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent" />
    </div>
  )
}

function DetailBlock({ label, children }) {
  return (
    <div>
      <h4 className="mono-tag mb-1 text-2xs uppercase text-ink-faint">{label}</h4>
      <p className="text-sm leading-relaxed text-ink-muted">{children}</p>
    </div>
  )
}

export function FeaturedProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const { details } = project
  const categoryLabel = project.categoryLabel || project.categories.join(' / ')

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
      <Card className="grid gap-6 p-5 sm:grid-cols-5 sm:gap-8 sm:p-8">
        <div className="sm:col-span-2">
          <ProjectVisual index={index} />
        </div>

        <div className="flex min-w-0 flex-col justify-between sm:col-span-3">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <StatusBadge status={project.status} />
              {project.achievement && (
                <Badge tone="accent" className="gap-1.5">
                  <Trophy size={12} aria-hidden="true" />
                  {project.achievement}
                </Badge>
              )}
            </div>
            <p className="mono-tag mb-1 text-2xs uppercase text-ink-faint">{categoryLabel}</p>
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              {project.name}
            </h3>
            {project.tagline && (
              <p className="mt-1 text-sm text-ink-faint">{project.tagline}</p>
            )}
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
            {project.github && (
              <Button href={project.github} size="sm" variant="secondary" icon={Github} iconPosition="left">
                GitHub
              </Button>
            )}
            {project.demo && (
              <Button href={project.demo} size="sm" variant="accent" icon={ArrowUpRight}>
                Live demo
              </Button>
            )}
            {details && (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={panelId}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {open ? 'Hide details' : 'Details'}
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
              </button>
            )}
          </div>
        </div>

        {details && open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-5 border-t border-border pt-6 sm:col-span-5 sm:grid-cols-2"
          >
            <div className="flex flex-col gap-4">
              <DetailBlock label="Overview">{details.overview}</DetailBlock>
              <DetailBlock label="Problem">{details.problem}</DetailBlock>
              <DetailBlock label="Solution">{details.solution}</DetailBlock>
            </div>
            <div>
              <h4 className="mono-tag mb-2 text-2xs uppercase text-ink-faint">Key features</h4>
              <ul className="grid gap-1.5 text-sm text-ink-muted">
                {details.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span className="min-w-0">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </Card>
    </motion.div>
  )
}
