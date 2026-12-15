"use client"

import asstects, { educationInfo, experienceInfo, tools } from '@/assects/assets'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { MotionConfig, motion, type Variants } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { AiOutlineProject } from 'react-icons/ai'
import { FaRegHandshake } from 'react-icons/fa'
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineOfficeBuilding } from 'react-icons/hi'
import { IoIosArrowRoundForward, IoMdClose } from 'react-icons/io'
import { MdSchool } from 'react-icons/md'
import { PiGithubLogoThin } from 'react-icons/pi'
import IconButton from './Atoms/IconButton'

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } },
}

const fadeInScale: Variants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: easeOut } },
}

const stagger: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.1, staggerChildren: 0.12 } },
}

const cardList: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.1, staggerChildren: 0.08 } },
}

const toolList: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } },
}

const toolItem: Variants = {
    hidden: { opacity: 0, y: 10, scale: 0.85 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: easeOut } },
}

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'

const cardClassName =
    'group relative flex h-full w-full flex-row items-center gap-4 rounded-2xl border border-[var(--border)] ' +
    'bg-[var(--card-bg)]/80 px-5 py-4 text-left cursor-pointer backdrop-blur-sm transition duration-300 ' +
    'sm:flex-col sm:items-center sm:gap-2 sm:px-4 sm:py-6 sm:text-center ' +
    'hover:-translate-y-1 hover:border-[var(--accent)]/45 hover:bg-[var(--card-bg-hover)] hover:shadow-[var(--card-shadow)] ' +
    `${focusRing} motion-reduce:transition-none motion-reduce:hover:translate-y-0`

const highlights = [
    {
        id: 'experience',
        icon: <FaRegHandshake />,
        title: 'Experience',
        value: '2.5+',
        caption: 'Years building products',
    },
    {
        id: 'education',
        icon: <MdSchool />,
        title: 'Education',
        value: 'B.Sc.',
        caption: 'Computer Science & Engineering',
    },
    {
        id: 'projects',
        icon: <AiOutlineProject />,
        title: 'Projects',
        value: '3+',
        caption: 'Real-world products shipped',
    },
] as const

type ActiveDialog = 'education' | 'experience' | null

const About = () => {
    const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null)
    // Kept so the panel keeps its content while it animates closed.
    const [lastDialog, setLastDialog] = useState<Exclude<ActiveDialog, null>>('experience')
    const shownDialog = activeDialog ?? lastDialog

    const openDialog = (dialog: Exclude<ActiveDialog, null>) => {
        setLastDialog(dialog)
        setActiveDialog(dialog)
    }

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="about"
                aria-label="About me"
                className="relative isolate w-full scroll-mt-20 overflow-x-clip px-5 py-16 text-[var(--font-color)] sm:px-8 lg:py-24"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-40 top-8 -z-10 size-96 rounded-full bg-[var(--accent)]/10 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 bottom-0 -z-10 size-80 rounded-full bg-emerald-400/6 blur-3xl"
                />

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 'some', margin: '0px 0px -40px 0px' }}
                    className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20"
                >
                    <motion.div variants={fadeInScale} className="order-1 mx-auto w-full max-w-sm">
                        <div className="relative lg:sticky lg:top-28">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-6 -z-10 rounded-full bg-[var(--accent)]/12 blur-3xl"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-[var(--accent)]/20 bg-[var(--accent)]/8 sm:translate-x-6 sm:translate-y-6"
                            />
                            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card-bg)] shadow-2xl shadow-black/20">
                                <Image
                                    src={asstects.profileppic}
                                    alt="Portrait of Nurnoby Rahaman"
                                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 320px"
                                    className="h-auto w-full object-cover transition duration-700 hover:scale-[1.02]"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                                />
                            </div>
                        </div>
                    </motion.div>

                    <div className="order-2 min-w-0">
                        <motion.div variants={fadeUp}>
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)] sm:text-sm">
                                Get To Know
                            </p>
                            <h2 className="mt-2 font-changa-one text-4xl leading-tight sm:text-5xl">About Me</h2>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] text-pretty sm:text-base">
                                A backend-focused full-stack engineer who enjoys turning real requirements into clean, reliable systems.
                            </p>
                        </motion.div>

                        <motion.ul variants={cardList} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {highlights.map(({ id, icon, title, value, caption }) => (
                                <motion.li key={id} variants={fadeUp} className="h-full">
                                    {id === 'experience' ? (
                                        <button
                                            type="button"
                                            onClick={() => openDialog('experience')}
                                            aria-haspopup="dialog"
                                            className={cardClassName}
                                        >
                                            <CardContent icon={icon} title={title} value={value} caption={caption} />
                                        </button>
                                    ) : id === 'education' ? (
                                        <button
                                            type="button"
                                            onClick={() => openDialog('education')}
                                            aria-haspopup="dialog"
                                            className={cardClassName}
                                        >
                                            <CardContent icon={icon} title={title} value={value} caption={caption} />
                                        </button>
                                    ) : (
                                        <Link href="#work" className={cardClassName}>
                                            <CardContent icon={icon} title={title} value={value} caption={caption} />
                                        </Link>
                                    )}
                                </motion.li>
                            ))}
                        </motion.ul>

                        <motion.div variants={fadeUp} className="mt-8 space-y-4">
                            <p className="text-lg font-medium leading-7 text-[var(--font-color)] sm:text-xl sm:leading-8">
                                Full-Stack Software Engineer
                                <span className="mx-2 text-[var(--accent)]" aria-hidden="true">·</span>
                                Backend Focused
                            </p>
                            <div className="space-y-4 text-sm leading-7 text-[var(--muted)] text-pretty sm:text-base sm:leading-8">
                                <p>
                                    I&apos;m Nurnoby Rahaman, a Full-Stack Software Engineer with 2.5+ years of experience
                                    specializing in backend development. At{' '}
                                    <strong className="font-semibold text-[var(--font-color)]">Icicle Corporation</strong> I
                                    build and maintain web applications with Node.js, Express.js, Next.js, and MongoDB,
                                    focused on API architecture, database design, and secure delivery.
                                </p>
                                <p>
                                    I&apos;m currently building the Actors&apos; Equity Platform — a workflow-driven
                                    membership product with referral validation, payment verification, admin approval,
                                    helpdesk ticketing, and role-based member management.
                                </p>
                                <p>
                                    Previously at Bulipe Tech, I improved backend APIs for Neelas and reduced API response
                                    time by 25% through query optimization and Redis caching. Before that, at BDEMR, I helped
                                    ship a secure MERN hospital management ERP and improved response times by around 30%.
                                </p>
                                <p>
                                    I work across PostgreSQL, MongoDB, Prisma, Redis, Docker, and TypeScript. I care most about
                                    clean architecture, performance, and building products that are easy to maintain.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeUp} className="mt-8">
                            <a
                                href="#contact"
                                className={`inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--bg)] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
                            >
                                Let&apos;s talk
                                <IoIosArrowRoundForward aria-hidden="true" className="text-2xl" />
                            </a>

                            <h3 className="mt-8 mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                                Tools I use
                            </h3>
                            <motion.ul variants={toolList} className="flex flex-wrap items-center gap-2.5">
                                {tools.map((tool, index) => (
                                    <motion.li
                                        key={index}
                                        variants={toolItem}
                                        whileHover={{ y: -4 }}
                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                        className="flex size-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card-bg)]/60 transition-colors duration-300 hover:border-[var(--accent)]/60 hover:bg-[var(--card-bg-hover)] motion-reduce:transition-none sm:size-12"
                                    >
                                        {index === 3 ? (
                                            <PiGithubLogoThin className="text-2xl" aria-label="GitHub" />
                                        ) : (
                                            <Image src={tool} alt="" className="h-auto w-5 sm:w-6" />
                                        )}
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </motion.div>
                    </div>
                </motion.div>

                <Dialog open={activeDialog !== null} onClose={() => setActiveDialog(null)} className="relative z-50">
                    <DialogBackdrop
                        transition
                        className="fixed inset-0 bg-[var(--dialog-bg)] backdrop-blur-sm transition-opacity duration-200 data-closed:opacity-0"
                    />
                    <div className="fixed inset-0 overflow-y-auto" data-lenis-prevent>
                        <div className="flex min-h-full items-end justify-center p-3 sm:items-center sm:p-6">
                            <DialogPanel
                                transition
                                className="w-full max-w-4xl rounded-3xl border border-[var(--border)] bg-[var(--dialoag-card-bg)] p-5 text-[var(--font-color)] shadow-2xl transition duration-200 data-closed:translate-y-4 data-closed:opacity-0 sm:p-8"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                                            {shownDialog === 'education' ? 'Academic Journey' : 'Career Journey'}
                                        </p>
                                        <DialogTitle as="h3" className="mt-2 font-changa-one text-3xl sm:text-4xl">
                                            {shownDialog === 'education' ? 'My Education' : 'My Experience'}
                                        </DialogTitle>
                                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                                            {shownDialog === 'education'
                                                ? 'A solid academic foundation in computer science, shaped by curiosity, consistency, and a love for building.'
                                                : 'A hands-on journey building real products, improving performance, and turning complex requirements into reliable systems.'}
                                        </p>
                                    </div>
                                    <IconButton
                                        type="button"
                                        size="small"
                                        variant="none"
                                        onClick={() => setActiveDialog(null)}
                                        className="shrink-0 border border-[var(--border)] bg-[var(--bg)]/70 text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent)]/45 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                                    >
                                        <IoMdClose aria-hidden="true" />
                                        <span className="sr-only">Close</span>
                                    </IconButton>
                                </div>
                                {shownDialog === 'education' ? <EducationDetails /> : <ExperienceDetails />}
                            </DialogPanel>
                        </div>
                    </div>
                </Dialog>
            </section>
        </MotionConfig>
    )
}

export default About

type CardContentProps = {
    icon: React.ReactNode
    title: string
    value: string
    caption: string
}

const CardContent = ({ icon, title, value, caption }: CardContentProps) => (
    <>
        <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-xl text-[var(--accent)] sm:size-10"
        >
            {icon}
        </span>
        <span className="flex min-w-0 flex-1 flex-col items-start gap-1 sm:flex-none sm:items-center sm:gap-2">
            <span className="font-changa-one text-2xl leading-none text-[var(--font-color)] sm:text-3xl">{value}</span>
            <span className="text-[11px] font-semibold uppercase leading-4 tracking-[0.16em] text-[var(--muted)]">
                {title}
            </span>
            <span className="text-xs leading-5 text-[var(--muted)] sm:text-[13px]">{caption}</span>
        </span>
        <IoIosArrowRoundForward
            aria-hidden="true"
            className="absolute right-3 top-3 hidden -translate-x-1 text-xl text-[var(--accent)] opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block motion-reduce:transition-none"
        />
        <span className="sr-only">View details</span>
    </>
)

const EducationDetails = () => (
    <div className="relative mt-8">
        <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 hidden w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent sm:block"
        />
        <div className="space-y-5">
            {educationInfo.map((item, index) => (
                <article
                    key={item.degree}
                    className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-[var(--card-shadow)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:ml-10 sm:p-6"
                >
                    <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-7 hidden size-4 rounded-full border-4 border-[var(--dialoag-card-bg)] bg-[var(--accent)] shadow-[0_0_0_4px_rgba(0,0,0,0)] sm:block"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                                {item.field}
                            </p>
                            <h4 className="mt-2 text-lg font-semibold leading-snug text-[var(--font-color)] sm:text-xl">
                                {item.degree}
                            </h4>
                            <p className="mt-1 text-sm leading-6 text-[var(--muted)] sm:text-base">
                                {item.institution}
                                <span className="text-[var(--muted)]/70"> — {item.location}</span>
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                                {item.result}
                            </span>
                            <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1 text-xs font-medium text-[var(--muted)]">
                                {item.period}
                            </span>
                        </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                        {item.highlights.map((point) => (
                            <li key={point} className="flex gap-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
                                <span
                                    aria-hidden="true"
                                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                                />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="pointer-events-none absolute right-5 top-4 font-changa-one text-4xl text-[var(--accent)]/[0.07]">
                        0{index + 1}
                    </div>
                </article>
            ))}
        </div>
    </div>
)

const ExperienceDetails = () => (
    <div className="mt-8 space-y-5">
        {experienceInfo.map((item, index) => (
            <article
                key={`${item.company}-${item.period}`}
                className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]/60 p-5 transition duration-300 hover:border-[var(--accent)]/40 hover:shadow-[var(--card-shadow)] sm:p-6"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-[var(--accent)]/10 blur-2xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-5 hidden font-changa-one text-5xl leading-none text-[var(--accent)]/[0.07] sm:block"
                >
                    0{index + 1}
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-full bg-[var(--accent)]/10 px-3 py-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.16em] text-[var(--accent)]">
                                {item.type}
                            </span>
                            {index === 0 && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
                                    <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                                    Current
                                </span>
                            )}
                        </div>
                        <h4 className="mt-3 text-xl font-semibold leading-snug text-[var(--font-color)] sm:text-2xl">
                            {item.role}
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
                            <span className="inline-flex items-center gap-1.5">
                                <HiOutlineOfficeBuilding className="text-[var(--accent)]" aria-hidden="true" />
                                {item.company}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <HiOutlineLocationMarker className="text-[var(--accent)]" aria-hidden="true" />
                                {item.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <HiOutlineCalendar className="text-[var(--accent)]" aria-hidden="true" />
                                {item.period}
                            </span>
                        </div>
                    </div>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
                    {item.summary}
                </p>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                    <div>
                        <h5 className="flex items-center gap-2 text-sm font-semibold text-[var(--font-color)]">
                            <span className="h-px w-4 bg-[var(--accent)]" aria-hidden="true" />
                            Key Responsibilities
                        </h5>
                        <ul className="mt-3 space-y-2">
                            {item.responsibilities.map((point) => (
                                <li key={point} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h5 className="flex items-center gap-2 text-sm font-semibold text-[var(--font-color)]">
                            <span className="h-px w-4 bg-emerald-500" aria-hidden="true" />
                            Key Achievements
                        </h5>
                        <ul className="mt-3 space-y-2">
                            {item.achievements.map((point) => (
                                <li key={point} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1 text-xs font-medium text-[var(--muted)]"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </article>
        ))}
    </div>
)
