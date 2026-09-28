import { motion } from 'framer-motion'
import { Figma } from 'lucide-react'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { fadeUp, viewport } from '../../lib/motion'

/**
 * Visual placeholder panel. Swap for an <img src="/src/assets/images/..." />
 * of the real Figma preview once available — see README.
 */
function DesignVisual() {
  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border border-border bg-canvas bg-grid-faint bg-[length:24px_24px]">
      <Figma size={28} strokeWidth={1.5} className="text-ink-faint" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent" />
    </div>
  )
}

export function DesignCard({ project }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="h-full">
      <Card className="flex h-full flex-col p-5 sm:p-6">
        <DesignVisual />

        <h3 className="mt-5 font-display text-base font-semibold text-ink">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <div className="mb-6 mt-4 flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <Badge key={t} tone="accent">
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-auto">
          <Button href={project.figmaUrl} size="sm" variant="secondary" icon={Figma} iconPosition="left">
            View Figma design
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
