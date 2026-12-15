"use client"

import { MotionConfig, motion, type Variants } from 'motion/react'
import { FaCode, FaDatabase, FaLock, FaServer } from 'react-icons/fa'
import SubAndTitle from './Atoms/SubAndTitle'

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const cardList: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.1, staggerChildren: 0.1 } },
}

const card: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}

const tagList: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
}

const tag: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: easeOut } },
}

const services = [
    {
        id: 'backend',
        icon: <FaServer />,
        title: 'Backend & API Development',
        description:
            'Production REST APIs with Node.js and Express — clean routing, validation, and error handling that frontend and mobile teams can build on without friction, plus .NET Core (MVC) experience when a project calls for it.',
        tags: ['Node.js', 'Express.js', 'REST APIs', '.NET Core', 'Docker'],
    },
    {
        id: 'database',
        icon: <FaDatabase />,
        title: 'Database Design & Performance',
        description:
            'Relational and document data modelling with PostgreSQL, MongoDB, Prisma, and Mongoose. Query tuning and Redis caching that cut API response times by up to 30% on live products.',
        tags: ['PostgreSQL', 'MongoDB', 'Prisma', 'Redis'],
    },
    {
        id: 'auth',
        icon: <FaLock />,
        title: 'Authentication & Security',
        description:
            'JWT, Firebase Auth, and OAuth2 flows with role-based access control — secure sessions, protected routes, and permission models for products with multiple user roles.',
        tags: ['JWT', 'Firebase Auth', 'OAuth2', 'RBAC'],
    },
    {
        id: 'fullstack',
        icon: <FaCode />,
        title: 'Full-Stack Delivery',
        description:
            'End-to-end delivery with Next.js and React on top of the API — dashboards, admin panels, and account flows built with Tailwind CSS and Material UI, shipped and maintained.',
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Material UI'],
    },
]

const Services = () => {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="services"
                aria-label="Services"
                className="relative isolate w-full scroll-mt-20 overflow-x-clip px-5 py-16 text-[var(--font-color)] sm:px-8 lg:py-24"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-40 top-10 -z-10 size-96 rounded-full bg-[var(--accent)]/8 blur-3xl"
                />

                <SubAndTitle
                    subTitle="What I Do"
                    title="Services"
                    desc="Backend-first engineering with the full stack in view — from API architecture and database design to the interfaces that sit on top of them."
                    style="text-[var(--font-color)]"
                />

                <motion.ul
                    variants={cardList}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 'some', margin: '0px 0px -60px 0px' }}
                    className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5"
                >
                    {services.map(({ id, icon, title, description, tags }, index) => (
                        <motion.li
                            key={id}
                            variants={card}
                            whileHover={{ y: -6 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)]/40 hover:shadow-[var(--card-shadow)] sm:p-7"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-20 -right-16 size-44 rounded-full bg-[var(--accent)]/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                            />

                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute right-5 top-4 font-changa-one text-2xl leading-none text-[var(--accent)]/15 transition-colors duration-300 group-hover:text-[var(--accent)]/25 sm:right-6"
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <span className="relative flex size-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-xl text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                                <span aria-hidden="true">{icon}</span>
                            </span>

                            <h3 className="relative mt-5 pr-10 text-lg font-semibold text-balance sm:text-xl">{title}</h3>
                            <p className="relative mt-3 flex-1 text-sm leading-6 text-[var(--muted)] text-pretty sm:text-[15px] sm:leading-7">
                                {description}
                            </p>

                            <motion.ul variants={tagList} className="relative mt-5 flex flex-wrap gap-2" aria-label={`${title} tools`}>
                                {tags.map((technology) => (
                                    <motion.li
                                        key={technology}
                                        variants={tag}
                                        className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-1 text-[11px] font-medium leading-5 text-[var(--muted)] sm:text-xs"
                                    >
                                        {technology}
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </motion.li>
                    ))}
                </motion.ul>
            </section>
        </MotionConfig>
    )
}

export default Services

