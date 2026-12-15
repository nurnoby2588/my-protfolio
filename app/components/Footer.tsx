"use client"

import asstects, { emailAccount, socialAccount } from '@/assects/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion, MotionConfig, type Variants } from "motion/react"
import { FiArrowUp, FiMail, FiMapPin } from "react-icons/fi"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}

const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'

const navLinks = [
    { name: 'Home', href: '#top' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skill' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
]

function Footer() {
    const year = new Date().getFullYear()

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <MotionConfig reducedMotion="user">
            <footer className='relative overflow-x-clip border-t border-[var(--border)] bg-[var(--card-bg)]/40 text-[var(--font-color)]'>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-0 -z-10 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--accent)]/50 to-transparent"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-[var(--accent)]/6 blur-3xl"
                />

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className='mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-14'
                >
                    <div className='grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.9fr] lg:gap-8'>
                        {/* Brand */}
                        <motion.div variants={fadeUp}>
                            <Link href="#top" className="inline-block rounded-xl" aria-label="Go to top">
                                <Image
                                    className='size-14 object-contain sm:size-16'
                                    src={asstects.nurlogo}
                                    alt='Nurnoby Rahaman logo'
                                />
                            </Link>
                            <p className='mt-4 max-w-sm text-sm leading-7 text-[var(--muted)] text-pretty'>
                                Full-stack software engineer focused on building reliable backend systems and clean, user-friendly web products.
                            </p>
                            <div className='mt-5 space-y-3 text-sm text-[var(--muted)]'>
                                <a href={`mailto:${emailAccount}`} className='group inline-flex items-center gap-3 transition-colors duration-300 hover:text-[var(--accent)]'>
                                    <span className='flex size-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent)]/40'>
                                        <FiMail aria-hidden="true" />
                                    </span>
                                    <span className='font-medium'>{emailAccount}</span>
                                </a>
                                <p className='flex items-center gap-3'>
                                    <span className='flex size-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--accent)]'>
                                        <FiMapPin aria-hidden="true" />
                                    </span>
                                    <span>Dhaka, Bangladesh</span>
                                </p>
                            </div>
                        </motion.div>

                        {/* Quick links */}
                        <motion.div variants={fadeUp}>
                            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[var(--font-color)]'>Quick Links</p>
                            <ul className='mt-4 space-y-2.5'>
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className={`group inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors duration-300 hover:text-[var(--accent)] ${focusRing}`}
                                        >
                                            <span className='h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-3' aria-hidden="true" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Social / CTA */}
                        <motion.div variants={fadeUp}>
                            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[var(--font-color)]'>Let&apos;s connect</p>
                            <p className='mt-4 text-sm leading-7 text-[var(--muted)] text-pretty'>
                                Open to opportunities and collaborations. Feel free to reach out.
                            </p>
                            <div className='mt-4 flex flex-wrap gap-3'>
                                {socialAccount.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        className="group flex size-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 text-base text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:text-[var(--accent)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                    >
                                        <span className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">{social.icon}</span>
                                    </a>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={scrollToTop}
                                className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-2 text-xs font-semibold text-[var(--muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                                <span>Back to top</span>
                                <FiArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                            </button>
                        </motion.div>
                    </div>

                    <motion.div variants={fadeUp} className='mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row'>
                        <p>© {year} <span className="font-medium text-[var(--font-color)]">Nurnoby Rahaman</span>. All rights reserved.</p>
                        <p className='flex items-center gap-1.5'>
                            Built with <span className="text-[var(--accent)]">Next.js</span>
                        </p>
                    </motion.div>
                </motion.div>
            </footer>
        </MotionConfig>
    )
}

export default Footer

