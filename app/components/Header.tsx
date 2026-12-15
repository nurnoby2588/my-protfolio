"use client"

import asstects, { socialAccount } from '@/assects/assets'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { GoDownload } from 'react-icons/go'
import { HiOutlineArrowRight } from 'react-icons/hi2'
import Typewriter from './Atoms/Typewriter'
import { hasPlayedHeroIntro, markHeroIntroDone } from './Atoms/heroIntro'

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'

const response: { key: string; value: string | string[] }[] = [
    { key: 'role', value: 'Full Stack Developer' },
    { key: 'company', value: 'Icicle Corporation' },
    { key: 'focus', value: 'Backend-first product development' },
    { key: 'stack', value: ['Next.js', 'Node.js', 'Express', 'MongoDB'] },
    { key: 'building', value: ['Membership platform', 'Multi-vendor commerce'] },
    { key: 'learning', value: ['PostgreSQL', 'System Design', 'Docker'] },
]

const PHRASES = [
    'building reliable backend systems',
    'shipping real-world product features',
    'designing clean APIs and workflows',
    'working with Next.js, Node.js, and MongoDB',
]

const INTRO =
    'I build practical web products with a backend-first mindset. At Icicle Corporation, I work on APIs, workflows, and full-stack features that solve real business problems.'

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` })

const Text = ({ children }: { children: string }) => (
    <span className="text-[var(--accent)]">&quot;{children}&quot;</span>
)

const socialName = (link: string) =>
    ['GitHub', 'LinkedIn', 'Facebook'].find((name) => link.toLowerCase().includes(name.toLowerCase())) ?? 'Social profile'

const SentenceReveal = ({ text, start = 0, step = 0.018 }: { text: string; start?: number; step?: number }) => {
    const words = text.split(' ')

    return (
        <>
            {words.map((word, index) => (
                <React.Fragment key={`${word}-${index}`}>
                    <span className="hero-word inline-block" style={delay(start + index * step)}>{word}</span>
                    {index < words.length - 1 ? ' ' : null}
                </React.Fragment>
            ))}
        </>
    )
}

const Header = () => {
    useEffect(() => {
        if (hasPlayedHeroIntro()) return
        const timer = window.setTimeout(markHeroIntroDone, 2100)
        return () => window.clearTimeout(timer)
    }, [])

    return (
        <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pb-14 pt-28 text-[var(--font-color)] sm:px-8 lg:pb-16">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--border)_70%,transparent)_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_72%)]"
            />
            <div
                aria-hidden="true"
                className="hero-orb pointer-events-none absolute -right-16 top-10 -z-10 size-72 rounded-full bg-[var(--accent)]/14 blur-3xl sm:size-96"
            />
            <div
                aria-hidden="true"
                className="hero-orb pointer-events-none absolute -left-24 bottom-0 -z-10 size-72 rounded-full bg-emerald-400/10 blur-3xl sm:size-96"
                style={{ animationDelay: '-9s', animationDuration: '26s' }}
            />

            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
                <div className="min-w-0">
                    <div className="hero-in flex flex-wrap items-center gap-4">
                        <span className="relative inline-flex shrink-0">
                            <Image
                                src={asstects.profileppic}
                                alt="Portrait of Nurnoby Rahaman"
                                priority
                                sizes="72px"
                                className="size-16 rounded-full border-2 border-[var(--accent)]/80 bg-white object-cover shadow-lg shadow-black/10 sm:size-[72px]"
                            />
                            <span aria-hidden="true" className="avatar-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--accent)]" />
                        </span>
                        <div className="min-w-0">
                            <p className="font-ovo text-xl sm:text-2xl">Nurnoby Rahaman</p>
                            <p className="mt-1 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
                                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                                Available for opportunities
                            </p>
                        </div>
                    </div>

                    <p className="hero-in mt-7 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-sm" style={delay(0.05)}>
                        Full Stack Software Engineer
                    </p>

                    <h1 className="mt-4 max-w-3xl font-changa-one text-[3.1rem] leading-[0.96] sm:text-6xl lg:text-7xl xl:text-[5.3rem]">
                        {['Building', 'useful', 'products', 'that', 'work.'].map((word, index) => (
                            <React.Fragment key={`${word}-${index}`}>
                                <span className={`hero-word inline-block ${index > 1 ? 'text-[var(--accent)]' : ''}`} style={delay(0.1 + index * 0.07)}>
                                    {word}
                                </span>
                                {' '}
                            </React.Fragment>
                        ))}
                    </h1>

                    <p className="hero-in mt-4 flex min-h-[3.2em] items-baseline gap-2 font-mono text-[13px] leading-6 text-[var(--muted)] sm:min-h-[1.6em] sm:text-sm" style={delay(0.42)}>
                        <span aria-hidden="true" className="text-[var(--accent)]">&gt;_</span>
                        <Typewriter phrases={PHRASES} className="text-[var(--font-color)]" />
                    </p>

                    <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] text-pretty sm:text-lg sm:leading-8">
                        <SentenceReveal text={INTRO} start={0.52} />
                    </p>

                    <div className="hero-in mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(0.82)}>
                        <a href="#work" className={`group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--font-color)] px-7 py-3.5 font-semibold text-[var(--bg)] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl motion-reduce:transform-none ${focusRing}`}>
                            View projects
                            <HiOutlineArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                        <a href="/Nurnoby_Rahman.pdf" download className={`inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)]/70 px-7 py-3.5 font-semibold text-[var(--font-color)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 motion-reduce:transform-none ${focusRing}`}>
                            Download resume <GoDownload aria-hidden="true" />
                        </a>
                    </div>

                    <div className="hero-in mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" style={delay(0.92)}>
                        <ul className="flex gap-2">
                            {socialAccount.map((account) => (
                                <li key={account.name}>
                                    <a
                                        href={account.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={socialName(account.link)}
                                        className={`flex size-11 items-center justify-center rounded-full border border-transparent text-2xl text-[var(--muted)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--border)] hover:bg-[var(--card-bg)] hover:text-[var(--accent)] ${focusRing}`}
                                    >
                                        {account.icon}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="hidden h-5 w-px bg-[var(--border)] sm:block" aria-hidden="true" />
                        <p className="text-sm text-[var(--muted)]">Based in Dhaka, Bangladesh</p>
                    </div>
                </div>

                <figure aria-label="Profile summary" className="hero-in relative min-w-0 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)]/85 shadow-2xl shadow-black/10 backdrop-blur-sm" style={delay(0.45)}>
                    <div aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-[var(--accent)]/12 blur-2xl" />
                    <figcaption className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 font-mono text-sm">
                        <span className="min-w-0 truncate text-[var(--muted)]"><strong className="text-[var(--font-color)]">GET</strong> /api/developer</span>
                        <span className="shrink-0 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">200 OK</span>
                    </figcaption>
                    <div className="p-5 font-mono text-[13px] leading-7 break-words sm:p-6 sm:text-sm">
                        <span className="text-[var(--muted)]">{'{'}</span>
                        <dl className="space-y-1 pl-4 py-2">
                            {response.map(({ key, value }, index) => (
                                <div key={key} className="hero-in" style={delay(0.62 + index * 0.08)}>
                                    <dt className="inline font-semibold text-[var(--font-color)]">&quot;{key}&quot;</dt>
                                    <dd className="inline text-[var(--muted)]">
                                        <span>: </span>
                                        {Array.isArray(value) ? (
                                            <>
                                                <span>[</span>
                                                {value.map((item, position) => (
                                                    <React.Fragment key={item}>
                                                        <Text>{item}</Text>
                                                        {position < value.length - 1 && <span>, </span>}
                                                    </React.Fragment>
                                                ))}
                                                <span>]</span>
                                            </>
                                        ) : (
                                            <Text>{value}</Text>
                                        )}
                                        {index < response.length - 1 && <span>,</span>}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <span className="text-[var(--muted)]">{'}'}</span>
                    </div>
                </figure>
            </div>
        </section>
    )
}

export default Header
