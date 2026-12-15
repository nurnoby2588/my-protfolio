"use client"

import { skills } from '@/assects/assets'
import { MotionConfig, motion, type Variants } from 'motion/react'
import Image from 'next/image'
import { FaCode, FaDatabase, FaLaptopCode, FaLock, FaServer, FaTools } from 'react-icons/fa'
import SubAndTitle from './Atoms/SubAndTitle'

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const sectionVariants: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.05, staggerChildren: 0.08 } },
}

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 26 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}

const cardList: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.05, staggerChildren: 0.08 } },
}

const chipList: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.08, staggerChildren: 0.035 } },
}

const chip: Variants = {
    hidden: { opacity: 0, y: 8, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: easeOut } },
}

const skillByName = new Map(skills.map((skill) => [skill.title, skill]))

// These brand marks are near-black, so they vanish on the dark theme.
const darkLogos = new Set(['Next.js', 'Express.js', 'Tailwind CSS', 'Prisma', 'vercel', 'GitHub'])

const alsoUsed = ['Python', 'PHP', 'C#', 'C', 'SQL', 'Postman', 'VS Code', 'Visual Studio', 'Figma']

const dailyDrivers = [
    'TypeScript',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'MongoDB',
    'Prisma',
    'Next.js',
    'React.js',
    'Redis',
    'Docker',
]

const groups = [
    {
        id: 'languages',
        icon: <FaCode />,
        label: 'Languages',
        blurb: 'TypeScript and JavaScript, plus the markup and styling core.',
        items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
        id: 'frontend',
        icon: <FaLaptopCode />,
        label: 'Frontend',
        blurb: 'Component systems, responsive layouts, and design systems.',
        items: ['React.js', 'Next.js', 'Tailwind CSS', 'Material UI', 'Bootstrap'],
    },
    {
        id: 'backend',
        icon: <FaServer />,
        label: 'Backend',
        blurb: 'REST APIs, server-side logic, and service architecture.',
        items: ['Node.js', 'Express.js', '.net'],
    },
    {
        id: 'databases',
        icon: <FaDatabase />,
        label: 'Databases & ORMs',
        blurb: 'Relational and document modelling with typed ORMs.',
        items: ['PostgreSQL', 'MongoDB', 'MS SQL', 'Prisma'],
    },
    {
        id: 'auth',
        icon: <FaLock />,
        label: 'Auth & Identity',
        blurb: 'Tokens, identity providers, and role-based access control.',
        items: ['jwt', 'firebase'],
    },
    {
        id: 'tooling',
        icon: <FaTools />,
        label: 'Tooling & Deploy',
        blurb: 'Version control, hosting, and release workflow.',
        items: ['Git', 'GitHub', 'vercel', 'netlify'],
    },
]

const prettyName = (name: string) => {
    if (name === '.net') return '.NET'
    if (name === 'jwt') return 'JWT'
    if (name === 'firebase') return 'Firebase'
    if (name === 'vercel') return 'Vercel'
    if (name === 'netlify') return 'Netlify'
    return name
}

const Skills = () => {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="skill"
                aria-label="Technical skills"
                className="relative isolate w-full scroll-mt-20 overflow-x-clip px-5 py-16 text-[var(--font-color)] sm:px-8 lg:py-24"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-40 top-16 -z-10 size-96 rounded-full bg-[var(--accent)]/8 blur-3xl"
                />

                <SubAndTitle
                    subTitle="Tech Stack"
                    title="Technical Skills"
                    desc="The tools I use to design, build, and ship production software — grouped the way I actually work with them."
                    style="text-[var(--font-color)]"
                />

                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 'some', margin: '0px 0px -60px 0px' }}
                    className="mx-auto max-w-6xl"
                >
                    <motion.div
                        variants={fadeUp}
                        className="relative overflow-hidden rounded-2xl border border-[var(--accent)]/25 bg-[var(--card-bg)] p-5 sm:p-6"
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-16 -right-10 size-40 rounded-full bg-[var(--accent)]/15 blur-2xl"
                        />
                        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                            <div className="shrink-0">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                                    Daily drivers
                                </p>
                                <p className="mt-1 text-xs text-[var(--muted)] sm:text-[13px]">
                                    What I reach for first on a new feature.
                                </p>
                            </div>
                            <ul className="flex flex-wrap gap-2 sm:ml-auto">
                                {dailyDrivers.map((technology) => (
                                    <li
                                        key={technology}
                                        className="rounded-full bg-[var(--accent)]/10 px-3 py-1 text-[11px] font-semibold leading-5 text-[var(--accent)] sm:text-xs"
                                    >
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    <motion.ul
                        variants={cardList}
                        className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                    >
                        {groups.map(({ id, icon, label, blurb, items }) => (
                            <motion.li
                                key={id}
                                variants={fadeUp}
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)]/40 hover:shadow-[var(--card-shadow)]"
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -top-20 -right-16 size-40 rounded-full bg-[var(--accent)]/12 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                                />

                                <div className="relative flex items-center gap-3">
                                    <span className="flex size-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-base text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                                        <span aria-hidden="true">{icon}</span>
                                    </span>
                                    <h3 className="text-sm font-semibold sm:text-base">{label}</h3>
                                    <span className="ml-auto rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]">
                                        {items.length}
                                    </span>
                                </div>

                                <p className="relative mt-2 text-xs leading-5 text-[var(--muted)] sm:text-[13px]">{blurb}</p>

                                <motion.ul variants={chipList} className="relative mt-4 flex flex-wrap gap-2">
                                    {items.map((name) => {
                                        const skill = skillByName.get(name)

                                        return (
                                            <motion.li
                                                key={name}
                                                variants={chip}
                                                whileHover={{ y: -3 }}
                                                transition={{ duration: 0.18, ease: 'easeOut' }}
                                                className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-1.5 text-xs font-medium text-[var(--font-color)] transition-colors duration-300 hover:border-[var(--accent)]/60 motion-reduce:transition-none sm:text-[13px]"
                                            >
                                                {skill ? (
                                                    <Image
                                                        src={skill.image}
                                                        alt=""
                                                        className={`size-4 shrink-0 object-contain sm:size-[18px] ${darkLogos.has(name) ? 'logo-invert' : ''}`}
                                                    />
                                                ) : null}
                                                {prettyName(name)}
                                            </motion.li>
                                        )
                                    })}
                                </motion.ul>
                            </motion.li>
                        ))}
                    </motion.ul>

                    <motion.p
                        variants={fadeUp}
                        className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-6 text-[var(--muted)] text-pretty sm:text-[13px]"
                    >
                        <span className="font-semibold text-[var(--font-color)]">Also worked with:</span>
                        <span>{alsoUsed.join(' · ')}</span>
                        <span className="text-[var(--muted)]/80">
                            — plus OOP, SOLID, and MVC patterns in production code.
                        </span>
                    </motion.p>
                </motion.div>
            </section>
        </MotionConfig>
    )
}

export default Skills

