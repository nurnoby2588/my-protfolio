"use client"

import React, { useState } from 'react'
import SubAndTitle from './Atoms/SubAndTitle'
import { motion, MotionConfig, type Variants } from "motion/react"
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi"
import { HiOutlinePaperAirplane } from "react-icons/hi2"
import { emailAccount, socialAccount } from '@/assects/assets'

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}

const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

type Status = { type: 'idle' | 'sending' | 'success' | 'error'; message: string }

const Contact = () => {
    const [status, setStatus] = useState<Status>({ type: 'idle', message: '' })

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = event.currentTarget
        setStatus({ type: 'sending', message: 'Sending your message...' })

        const formData = new FormData(form)
        // Web3Forms access key (sends submissions to the email configured on this key)
        formData.append("access_key", "754e40bc-4b38-4667-93a8-5e10ecd038e8")

        const name = formData.get('name')?.toString().trim() || 'New message'
        const email = formData.get('email')?.toString().trim() || ''
        const subject = formData.get('subject')?.toString().trim()
        formData.set("subject", subject ? `Portfolio: ${subject}` : `Portfolio contact from ${name}`)
        formData.append("from_name", "Portfolio Website")
        if (email) formData.append("replyto", email)

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            })

            const data = await response.json()

            if (data.success) {
                setStatus({ type: 'success', message: "Message sent successfully! I'll get back to you soon." })
                form.reset()
            } else {
                setStatus({ type: 'error', message: data.message || "Something went wrong. Please try again." })
            }
        } catch {
            setStatus({ type: 'error', message: "Network error. Please check your connection and try again." })
        }
    }

    const inputBase =
        "w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--input-fg)] " +
        "placeholder:text-[var(--placeholder)] outline-none transition-all duration-300 " +
        "hover:border-[var(--accent)]/50 focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"

    return (
        <MotionConfig reducedMotion="user">
            <section id='contact' className='relative isolate w-full scroll-mt-20 overflow-x-clip px-5 py-16 text-[var(--font-color)] sm:px-8 lg:py-24'>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-32 top-10 -z-10 size-80 rounded-full bg-[var(--accent)]/8 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 bottom-10 -z-10 size-96 rounded-full bg-[var(--accent)]/6 blur-3xl"
                />

                <SubAndTitle
                    style='text-[var(--font-color)]'
                    title='Get In Touch'
                    subTitle='Contact'
                    desc="Have a project, role, or opportunity in mind? I'd love to hear from you. Send a message and I'll get back to you."
                />

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15, margin: "0px 0px -60px 0px" }}
                    className='mx-auto mt-10 grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8'
                >
                    {/* Left: contact info */}
                    <motion.div variants={fadeUp} className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-8">
                        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[var(--accent)]/10 blur-2xl" />
                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-10 size-40 rounded-full bg-[var(--accent)]/8 blur-2xl" />

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Let&apos;s connect</p>
                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
                                <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
                                Available
                            </span>
                        </div>
                        <h3 className="mt-3 font-changa-one text-2xl leading-tight text-balance sm:text-3xl">
                            Let&apos;s build something <span className="text-[var(--accent)]">great</span> together.
                        </h3>
                        <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)] text-pretty sm:text-[15px]">
                            I&apos;m open to backend and full-stack opportunities, freelance projects, and collaborations.
                            Whether you have a question or just want to say hi, my inbox is always open.
                        </p>

                        <div className="mt-8 space-y-4">
                            <a
                                href={`mailto:${emailAccount}`}
                                className="group flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:bg-[var(--card-bg-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-lg text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                                    <FiMail aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold uppercase leading-4 tracking-[0.16em] text-[var(--muted)]">Email me at</p>
                                    <p className="mt-1 truncate text-sm font-medium text-[var(--font-color)] sm:text-[15px]">{emailAccount}</p>
                                </div>
                                <FiArrowUpRight className="ml-auto shrink-0 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" aria-hidden="true" />
                            </a>

                            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-4">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-lg text-[var(--accent)]">
                                    <FiMapPin aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold uppercase leading-4 tracking-[0.16em] text-[var(--muted)]">Location</p>
                                    <p className="mt-1 text-sm font-medium text-[var(--font-color)] sm:text-[15px]">Dhaka, Bangladesh</p>
                                </div>
                                <span className="ml-auto hidden shrink-0 text-[11px] font-medium text-[var(--muted)] sm:block">
                                    GMT+6
                                </span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Find me on</p>
                            <div className="mt-3 flex flex-wrap gap-3">
                                {socialAccount.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        className="group flex size-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 text-lg text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:text-[var(--accent)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                    >
                                        <span className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">{social.icon}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: form */}
                    <motion.div variants={fadeUp} className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-8">
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-[var(--font-color)] sm:text-xl">Send me a message</h3>
                            <p className="mt-1 text-sm text-[var(--muted)]">Fill out the form and I&apos;ll respond as soon as possible.</p>
                        </div>

                        <form onSubmit={onSubmit} className="space-y-4">
                            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Your name</span>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        className={inputBase}
                                    />
                                </label>
                                <label className="block">
                                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Your email</span>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="john@example.com"
                                        autoComplete="email"
                                        className={inputBase}
                                    />
                                </label>
                            </div>

                            <label className="block">
                                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Subject</span>
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Project inquiry / Job opportunity"
                                    className={inputBase}
                                />
                            </label>

                            <label className="block">
                                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Message</span>
                                <textarea
                                    name="message"
                                    required
                                    rows={5}
                                    placeholder="Tell me about your project or opportunity..."
                                    className={`${inputBase} min-h-[140px] resize-y`}
                                />
                            </label>

                            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs leading-5 text-[var(--muted)]">
                                    I reply to every message, usually within a day.
                                </p>
                                <button
                                    type="submit"
                                    disabled={status.type === 'sending'}
                                    className="group inline-flex items-center justify-center gap-2 self-start rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--bg)] shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                >
                                    {status.type === 'sending' ? (
                                        <>
                                            <span className="size-4 animate-spin rounded-full border-2 border-[var(--bg)]/40 border-t-[var(--bg)]" aria-hidden="true" />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <HiOutlinePaperAirplane className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" aria-hidden="true" />
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="min-h-[1.5rem]" aria-live="polite" role="status">
                                {status.type === 'success' && (
                                    <p className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400">
                                        {status.message}
                                    </p>
                                )}
                                {status.type === 'error' && (
                                    <p className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
                                        {status.message}
                                    </p>
                                )}
                                {status.type === 'sending' && (
                                    <p className="px-1 text-sm text-[var(--muted)]">{status.message}</p>
                                )}
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            </section>
        </MotionConfig>
    )
}

export default Contact
