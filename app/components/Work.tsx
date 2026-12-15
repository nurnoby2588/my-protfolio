"use client"

import React, { useEffect, useRef } from 'react'
import SubAndTitle from './Atoms/SubAndTitle'
import { workData } from '@/assects/assets'
import Image from 'next/image'
import Link from 'next/link'
import { motion, MotionConfig, type Variants } from "motion/react"
import { FiArrowUpRight } from "react-icons/fi"
import { HiOutlineSparkles } from "react-icons/hi2"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18 } },
}

const card: Variants = {
    hidden: { opacity: 0, y: 48 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
}

const imageVariants = (fromLeft: boolean): Variants => ({
    hidden: { opacity: 0, x: fromLeft ? -40 : 40, scale: 0.98 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.75, ease: easeOut } },
})

const contentVariants = (fromLeft: boolean): Variants => ({
    hidden: { opacity: 0, x: fromLeft ? 40 : -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: easeOut, delay: 0.1 } },
})

const list: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
}

const listItem: Variants = {
    hidden: { opacity: 0, x: 12 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: easeOut } },
}

const Work = () => {
    const sectionRef = useRef<HTMLElement | null>(null)

    // The previews are very tall screenshots animating on a loop. Running that
    // offscreen keeps huge composited layers alive while the rest of the page
    // scrolls, so the animation is enabled only near the viewport.
    useEffect(() => {
        const section = sectionRef.current
        if (!section) return

        if (typeof IntersectionObserver === 'undefined') {
            section.dataset.previewActive = 'true'
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                section.dataset.previewActive = entry.isIntersecting ? 'true' : 'false'
            },
            { rootMargin: '300px 0px' },
        )
        observer.observe(section)
        return () => observer.disconnect()
    }, [])

    return (
        <MotionConfig reducedMotion="user">
        <section ref={sectionRef} id='work' className='relative isolate w-full scroll-mt-20 overflow-x-clip px-5 py-16 text-[var(--font-color)] sm:px-8 lg:py-24'>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-24 -z-10 size-96 rounded-full bg-[var(--accent)]/8 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 bottom-24 -z-10 size-80 rounded-full bg-[var(--accent)]/6 blur-3xl"
            />

            <SubAndTitle
                style='text-[var(--font-color)]'
                subTitle='My Portfolio'
                title='Latest Work'
                desc="Real-world products I've built and contributed to — from membership platforms and marketplaces to scalable backend systems."
            />

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08, margin: "0px 0px -60px 0px" }}
                className='mx-auto mt-10 flex max-w-6xl flex-col gap-6 lg:gap-8'
            >
                {workData.map((project, index) => {
                    const reversed = index % 2 === 1
                    return (
                        <motion.article
                            key={project.id}
                            variants={card}
                            className='group relative grid overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] transition-[border-color,box-shadow] duration-500 hover:border-[var(--accent)]/35 hover:shadow-[var(--card-shadow)] lg:grid-cols-2'
                        >
                            {/* hover glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-24 right-0 -z-0 size-72 rounded-full bg-[var(--accent)]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                            />

                            {/* Image / visual */}
                            <motion.div
                                variants={imageVariants(!reversed)}
                                className={`relative min-h-[240px] overflow-hidden bg-[linear-gradient(135deg,var(--card-bg-hover),var(--card-bg))] sm:min-h-[300px] lg:min-h-0 ${reversed ? 'lg:order-2' : ''}`}
                            >
                                {project.image ? (
                                    <div className="group/image absolute inset-0">
                                        {/* browser chrome */}
                                        <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-2 border-b border-[var(--border)]/70 bg-[var(--card-bg)]/90 px-4 py-2.5 backdrop-blur-sm">
                                            <span className="flex gap-1.5" aria-hidden="true">
                                                <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
                                                <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
                                                <span className="size-2.5 rounded-full bg-[#28c840]/80" />
                                            </span>
                                            <span className="ml-2 truncate rounded-md bg-[var(--bg)]/70 px-3 py-1 text-[10px] leading-4 text-[var(--muted)] sm:text-[11px]">
                                                {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.app'}
                                            </span>
                                        </div>
                                        <div className="work-preview-viewport absolute inset-x-0 bottom-0 top-10 overflow-hidden">
                                            <div className="work-preview-scroll absolute inset-x-0 top-0 will-change-transform">
                                                <Image
                                                    src={project.image}
                                                    alt={`${project.title} full page preview`}
                                                    className="block h-auto w-full object-cover object-top"
                                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                                    priority={index === 0}
                                                />
                                            </div>
                                        </div>
                                        {/* top/bottom fades */}
                                        <div className="pointer-events-none absolute inset-x-0 top-10 h-10 bg-gradient-to-b from-[var(--card-bg)]/35 to-transparent" />
                                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--card-bg)] via-[var(--card-bg)]/30 to-transparent" />
                                        <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)]/90 px-3 py-1.5 text-[10px] font-medium leading-none tracking-wide text-[var(--muted)] shadow-sm backdrop-blur-sm sm:text-[11px]">
                                            <span className="relative flex size-1.5" aria-hidden="true">
                                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent)] opacity-60 motion-reduce:hidden" />
                                                <span className="relative inline-flex size-1.5 rounded-full bg-[var(--accent)]" />
                                            </span>
                                            <span className="group-hover/image:hidden">Auto preview</span>
                                            <span className="hidden group-hover/image:inline">Paused</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="relative flex h-full min-h-[240px] flex-col items-center justify-center gap-4 overflow-hidden p-8 sm:min-h-[300px]">
                                        <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px]" />
                                        <div aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full bg-[var(--accent)]/10 blur-2xl" />
                                        <div aria-hidden="true" className="absolute -bottom-10 -left-10 size-40 rounded-full bg-[var(--accent)]/10 blur-2xl" />
                                        <span className="relative flex size-14 items-center justify-center rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-2xl font-changa-one text-[var(--accent)]">
                                            {project.number}
                                        </span>
                                        <div className="relative text-center">
                                            <p className="font-changa-one text-xl sm:text-2xl">{project.title}</p>
                                            <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1.5 text-[11px] leading-none text-[var(--muted)]">
                                                <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                                                Backend system • Private deployment
                                            </p>
                                        </div>
                                        <div className="relative mt-1 flex gap-2" aria-hidden="true">
                                            {["API", "DB", "AUTH"].map((t) => (
                                                <span key={t} className="rounded-md border border-[var(--border)] bg-[var(--bg)]/50 px-2.5 py-1 text-[10px] font-semibold leading-none tracking-[0.18em] text-[var(--muted)]">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>

                            {/* Content */}
                            <motion.div
                                variants={contentVariants(!reversed)}
                                className={`relative flex flex-col justify-center p-5 sm:p-6 lg:p-7 ${reversed ? 'lg:order-1' : ''}`}
                            >
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                                    <span className="font-changa-one text-sm leading-5 tracking-[0.2em] text-[var(--accent)]">{project.number}</span>
                                    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                                        <span className="h-px w-5 bg-[var(--border)]" aria-hidden="true" />
                                        <span className="text-[11px] font-semibold uppercase leading-5 tracking-[0.16em] text-[var(--muted)]">
                                            {project.label}
                                        </span>
                                        <span className="size-1 rounded-full bg-[var(--border)]" aria-hidden="true" />
                                        <span className="text-[11px] font-medium leading-5 text-[var(--muted)]">{project.company}</span>
                                    </span>
                                    {project.status && (
                                        <span className="ml-0.5 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-amber-600 dark:text-amber-400">
                                            <span className="size-1.5 animate-pulse rounded-full bg-amber-500" />
                                            {project.status}
                                        </span>
                                    )}
                                </div>

                                <h3 className="mt-3 font-changa-one text-2xl leading-tight text-balance sm:text-[1.7rem]">
                                    {project.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[var(--muted)] text-pretty">
                                    {project.summary}
                                </p>

                                <div className="mt-4">
                                    <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase leading-5 tracking-[0.16em] text-[var(--font-color)]">
                                        <HiOutlineSparkles className="text-[var(--accent)]" aria-hidden="true" />
                                        {project.pointsTitle}
                                    </p>
                                    <motion.ul variants={list} className="space-y-1.5">
                                        {project.points.map((point) => (
                                            <motion.li key={point} variants={listItem} className="flex items-start gap-2.5 text-[13px] leading-5 text-[var(--muted)]">
                                                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                                                <span>{point}</span>
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-1 text-[11px] font-medium leading-5 text-[var(--muted)] transition-colors duration-300 hover:border-[var(--accent)]/40 hover:text-[var(--font-color)]"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {project.liveUrl && (
                                    <div className="mt-5">
                                        <Link
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group/btn inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-4 py-2 text-sm font-semibold text-[var(--font-color)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                        >
                                            <span>Visit Live Website</span>
                                            <FiArrowUpRight className="text-base transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden="true" />
                                        </Link>
                                    </div>
                                )}
                            </motion.div>
                        </motion.article>
                    )
                })}
            </motion.div>
        </section>
        </MotionConfig>
    )
}

export default Work

