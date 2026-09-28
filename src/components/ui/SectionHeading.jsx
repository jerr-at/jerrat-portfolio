import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../../lib/motion'

export function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="mb-12 flex flex-col gap-3 sm:mb-16"
    >
      <div className="flex items-center gap-3 text-xs mono-tag text-ink-faint">
        {index && <span className="text-accent">{index}</span>}
        <span className="uppercase">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base text-ink-muted">{description}</p>
      )}
    </motion.div>
  )
}
