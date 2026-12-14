"use client"

import asstects, { educationInfo, tools } from '@/assects/assets'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { MotionConfig, motion, type Variants } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { AiOutlineProject } from 'react-icons/ai'
import { FaRegHandshake } from 'react-icons/fa'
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
    'group relative flex h-full w-full flex-col items-center gap-2 rounded-2xl border border-[var(--border)] ' +
    'bg-[var(--card-bg)] px-4 py-6 text-center cursor-pointer transition duration-300 ' +
    'hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--card-bg-hover)] hover:shadow-[var(--card-shadow)] ' +
    `${focusRing} motion-reduce:transition-none motion-reduce:hover:translate-y-0`

const highlights = [
    {
        id: 'experience',
        icon: <FaRegHandshake />,
        title: 'Experience',
        value: '2.5+',
        caption: 'Years of Experience',
        href: { pathname: '/experience', query: { title: 'Experience' } } as const,
    },
    {
        id: 'education',
        icon: <MdSchool />,
        title: 'Education',
        value: 'B.Sc.',
        caption: 'Computer Science & Engineering',
        href: null,
    },
    {
        id: 'projects',
        icon: <AiOutlineProject />,
        title: 'Projects',
        value: '3+',
        caption: 'Full Stack Projects',
        href: '#work',
    },
] as const

const About = () => {
    const [open, setOpen] = useState(false)

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="about"
                aria-label="About me"
                className="relative isolate w-full scroll-mt-20 overflow-x-clip px-5 py-16 text-[var(--font-color)] sm:px-8 lg:px-[8%] lg:py-24"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-40 top-8 -z-10 size-96 rounded-full bg-[var(--accent)]/10 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 bottom-0 -z-10 size-80 rounded-full bg-[var(--accent)]/5 blur-3xl"
                />

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 'some', margin: '0px 0px -40px 0px' }}
                    className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20"
                >
                    <motion.div variants={fadeInScale} className="order-1 mx-auto w-full max-w-xs sm:max-w-sm">
                        <div className="relative lg:sticky lg:top-28">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-6 -z-10 rounded-full bg-[var(--accent)]/15 blur-3xl"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 translate-x-5 translate-y-5 rounded-[2rem] bg-[var(--accent)]/25 sm:translate-x-7 sm:translate-y-7"
                            />
                            <div className="relative -rotate-3 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card-bg)] shadow-2xl shadow-black/30 transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none motion-reduce:hover:-rotate-3">
                                <Image
                                    src={asstects.profileppic}
                                    alt="Portrait of Nurnoby Rahaman"
                                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 320px"
                                    className="h-auto w-full object-cover"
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
                        </motion.div>

                        <motion.ul variants={cardList} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {highlights.map(({ id, icon, title, value, caption, href }) => (
                                <motion.li key={id} variants={fadeUp} className="h-full">
                                    {href ? (
                                        <Link href={href} className={cardClassName}>
                                            <CardContent icon={icon} title={title} value={value} caption={caption} />
                                        </Link>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setOpen(true)}
                                            aria-haspopup="dialog"
                                            className={cardClassName}
                                        >
                                            <CardContent icon={icon} title={title} value={value} caption={caption} />
                                        </button>
                                    )}
                                </motion.li>
                            ))}
                        </motion.ul>

                        <motion.div variants={fadeUp} className="mt-8 space-y-4">
                            <p className="text-lg font-medium leading-7 text-[var(--font-color)] sm:text-xl sm:leading-8">
                                Full-Stack Software Engineer | Backend Focused
                            </p>
                            <div className="space-y-4 text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                                <p>
                                    I&apos;m Nurnoby Rahaman, a Full-Stack Software Engineer with 2.5 years of experience
                                    specializing in backend development. At{' '}
                                    <strong className="font-semibold text-[var(--font-color)]">Icicle Corporation</strong> I
                                    build and maintain web applications with Node.js, Express.js, Next.js, and MongoDB,
                                    focused on API architecture, database design, and secure delivery.
                                </p>
                                <p>
                                    Right now I&apos;m building the Actors&apos; Equity Platform — a workflow-driven
                                    membership product with referral validation, payment verification, admin approval,
                                    helpdesk ticketing, and role-based member management.
                                </p>
                                <p>
                                    Previously at Bulipe Tech I enhanced backend APIs for Neelas, a social media platform,
                                    cutting API response time by 25% and lifting performance by 20% through query
                                    optimization and Redis caching. Before that, at BDEMR, I helped ship a secure MERN
                                    hospital management ERP and reduced response times by ~30%.
                                </p>
                                <p>
                                    I work across PostgreSQL, MongoDB, Prisma, Redis, Docker, and TypeScript, and I enjoy
                                    turning complex requirements into maintainable systems — with API architecture,
                                    performance, and clean code as the parts I care about most.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeUp} className="mt-8">
                            <a
                                href="#contact"
                                className={`inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--bg)] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
                            >
                                Let&apos;s Talk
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
                                        className="flex size-11 items-center justify-center rounded-xl border border-[var(--border)] transition-colors duration-300 hover:border-[var(--accent)]/60 hover:bg-[var(--card-bg)] motion-reduce:transition-none sm:size-12"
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

                <Dialog open={open} onClose={setOpen} className="relative z-50">
                    <DialogBackdrop
                        transition
                        className="fixed inset-0 bg-[var(--dialog-bg)] backdrop-blur-sm transition-opacity duration-200 data-closed:opacity-0"
                    />
                    <div className="fixed inset-0 overflow-y-auto" data-lenis-prevent>
                        <div className="flex min-h-full items-end justify-center p-3 sm:items-center sm:p-6">
                            <DialogPanel
                                transition
                                className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--dialoag-card-bg)] p-5 text-[var(--font-color)] shadow-xl transition duration-200 data-closed:translate-y-4 data-closed:opacity-0 sm:p-8"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <DialogTitle as="h3" className="font-changa-one text-2xl sm:text-4xl">
                                        My Education
                                    </DialogTitle>
                                    <IconButton
                                        type="button"
                                        size="small"
                                        onClick={() => setOpen(false)}
                                        className="shrink-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                                    >
                                        <IoMdClose aria-hidden="true" />
                                        <span className="sr-only">Close</span>
                                    </IconButton>
                                </div>
                                <EducationDetails />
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
            className="flex size-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-xl text-[var(--accent)]"
        >
            {icon}
        </span>
        <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            {title}
        </span>
        <span className="font-changa-one text-3xl leading-none text-[var(--accent)]">{value}</span>
        <span className="text-xs leading-5 text-[var(--muted)] sm:text-[13px]">{caption}</span>
        <IoIosArrowRoundForward
            aria-hidden="true"
            className="absolute right-3 top-3 -translate-x-1 text-xl text-[var(--accent)] opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
        />
        <span className="sr-only">View details</span>
    </>
)

const EducationDetails = () => (
    <div className="mt-5 space-y-3">
        {educationInfo.map((item, index) => (
            <div key={index} className="rounded-lg border border-[var(--border)] p-4 break-words sm:p-5">
                <h4 className="font-semibold">{item.title}</h4>
                {item.details.map((value, detailIndex) => (
                    <ul key={detailIndex} className="mt-2 ml-5 list-disc text-sm leading-7 sm:text-base">
                        <li>{value.Institution}</li>
                        <li>{value.Graduation}</li>
                        <li>{value.CGPA}</li>
                    </ul>
                ))}
            </div>
        ))}
    </div>
)
