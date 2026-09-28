import { motion } from 'framer-motion'
import { GraduationCap, Code2, BrainCircuit, PenTool } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { fadeUp, stagger, viewport } from '../../lib/motion'

const pillars = [
  {
    icon: Code2,
    title: 'Full-stack development',
    description:
      'Comfortable owning a feature end to end — from a Spring Boot or Django service to the React interface that sits on top of it.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & machine learning',
    description:
      'Building and shipping ML-driven tools, from exploratory models to systems people can actually rely on.',
  },
  {
    icon: PenTool,
    title: 'UI/UX design',
    description:
      'A product-design background that shapes how I think about interfaces before I write a line of frontend code.',
  },
  {
    icon: GraduationCap,
    title: 'Always learning',
    description:
      'Final-year B.Tech IT student, treating every project as a chance to go one layer deeper into how software actually works.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Backend-minded, full-stack in practice."
          description="A quick look at how I think about building software — and why the design side never really left."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-x-10 gap-y-12 lg:grid-cols-[1.1fr_1fr]"
        >
          <motion.p
            variants={fadeUp}
            className="text-lg leading-relaxed text-ink-muted sm:text-xl"
          >
            {
              "I'm a final-year B.Tech Information Technology student (CGPA 8.06) who builds real, working software rather than just studying it. My core strength is backend and full-stack engineering — Java, Python, Spring Boot, Django, and REST APIs — grounded in a solid foundation of Data Structures, Algorithms, and Object-Oriented Design."
            }
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-lg leading-relaxed text-ink-muted sm:text-xl"
          >
            {
              "Alongside that, I work in applied machine learning — TensorFlow, LSTM-based time-series modeling — and bring a UI/UX design sensibility from designing real interfaces in Figma. Across my end-to-end projects I've covered security log analysis, predictive maintenance, real-time risk systems, cybersecurity simulation, AI feedback tools, and LLM-agent automation, and I learn fastest by shipping."
            }
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pillars.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 ease-product hover:border-border-hover"
            >
              <Icon size={20} strokeWidth={1.75} className="text-accent" />
              <h3 className="mt-4 font-display text-base font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
