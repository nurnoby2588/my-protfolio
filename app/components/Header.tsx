"use client"

import asstects, { socialAccount } from '@/assects/assets'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { GoDownload } from 'react-icons/go'
import Typewriter from './Atoms/Typewriter'
import { hasPlayedHeroIntro, markHeroIntroDone } from './Atoms/heroIntro'

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'

const response: { key: string; value: string | string[] }[] = [
    { key: 'role', value: 'Full Stack Developer' },
    { key: 'company', value: 'Icicle Corporation' },
    { key: 'focus', value: 'Backend development' },
    { key: 'stack', value: ['Next.js', 'Node.js', 'Express', 'MongoDB'] },
    { key: 'building', value: ['Membership platform', 'Multi-vendor commerce'] },
    { key: 'learning', value: ['PostgreSQL', 'System Design', 'Docker'] },
]

const PHRASES = [
    'building product APIs at Icicle Corporation',
    'shipping multi-vendor commerce platforms',
    'crafting membership experiences',
    'Next.js · Node.js · Express · MongoDB',
]

const INTRO =
    'I build web products at Icicle Corporation with Next.js, Node.js, Express and MongoDB, including a membership platform and a multi-vendor commerce platform.'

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
    // Lock the entrance after it has finished so a re-render/re-mount can never replay it.
    // Longest entrance: 0.6s base delay + 5 * 0.09s stagger + 0.75s duration ≈ 1.8s.
    useEffect(() => {
        if (hasPlayedHeroIntro()) return
        const timer = window.setTimeout(markHeroIntroDone, 2100)
        return () => window.clearTimeout(timer)
    }, [])

    return (
        <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pb-16 pt-28 text-[var(--font-color)] sm:px-8">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1.5px,transparent_1.5px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_75%_45%,black,transparent_65%)]"
            />
            <div
                aria-hidden="true"
                className="hero-orb pointer-events-none absolute -right-20 top-4 -z-10 size-80 rounded-full bg-[var(--accent)]/15 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="hero-orb pointer-events-none absolute -left-32 bottom-0 -z-10 size-96 rounded-full bg-[var(--accent)]/10 blur-3xl"
                style={{ animationDelay: '-9s', animationDuration: '26s' }}
            />

            <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16">
                <div className="min-w-0">
                    <div className="hero-in flex items-center gap-4">
                        <span className="relative inline-flex shrink-0">
                            <Image
                                src={asstects.profile}
                                alt="Portrait of Nurnoby Rahaman"
                                priority
                                sizes="64px"
                                className="size-16 rounded-full border-2 border-[var(--accent)] bg-white object-cover"
                            />
                            <span aria-hidden="true" className="avatar-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--accent)]" />
                        </span>
                        <p className="font-ovo text-xl sm:text-2xl">Nurnoby Rahaman</p>
                    </div>

                    <h1 className="mt-6 font-changa-one text-[3.25rem] leading-[0.98] sm:text-7xl xl:text-[5.25rem]">
                        {['Full', 'Stack', 'Developer'].map((word, index) => (
                            <React.Fragment key={word}>
                                <span className="hero-word inline-block" style={delay(0.1 + index * 0.09)}>
                                    {word}
                                </span>
                                {index < 2 ? ' ' : null}
                            </React.Fragment>
                        ))}
                    </h1>

                    <p className="hero-in mt-4 flex min-h-[3.3em] items-baseline gap-2 font-mono text-[13px] leading-5 text-[var(--muted)] sm:min-h-[1.6em] sm:text-sm" style={delay(0.4)}>
                        <span aria-hidden="true" className="text-[var(--accent)]">›</span>
                        <Typewriter phrases={PHRASES} className="text-[var(--font-color)]" />
                    </p>

                    <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
                        <SentenceReveal text={INTRO} start={0.5} />
                    </p>

                    <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(0.8)}>
                        <a href="#work" className={`flex items-center justify-center rounded-full bg-[var(--font-color)] px-7 py-3.5 font-semibold text-[var(--bg)] transition hover:-translate-y-0.5 hover:shadow-xl motion-reduce:transform-none ${focusRing}`}>
                            View projects
                        </a>
                        <a href="/Nurnoby_Rahman.pdf" download className={`flex items-center justify-center gap-2 rounded-full border border-[var(--font-color)]/30 px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-[var(--font-color)] motion-reduce:transform-none ${focusRing}`}>
                            Download resume <GoDownload aria-hidden="true" />
                        </a>
                    </div>

                    <ul className="hero-in mt-6 flex gap-2" style={delay(0.9)}>
                        {socialAccount.map((account, index) => (
                            <li key={index}>
                                <a
                                    href={`${account.link}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={socialName(`${account.link}`)}
                                    className={`flex size-11 items-center justify-center rounded-full text-2xl transition hover:bg-[var(--font-color)] hover:text-[var(--bg)] ${focusRing}`}
                                >
                                    {account.icon}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <figure aria-label="Profile summary" className="hero-in min-w-0 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--input-bg)] shadow-2xl shadow-black/10" style={delay(0.45)}>
                    <figcaption className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 font-mono text-sm">
                        <span className="min-w-0 truncate"><strong>GET</strong> /api/developer</span>
                        <span className="shrink-0 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold">200 OK</span>
                    </figcaption>
                    <div className="p-5 font-mono text-[13px] leading-6 break-words sm:p-6 sm:text-sm sm:leading-7">
                        <span>{'{'}</span>
                        <dl className="pl-4">
                            {response.map(({ key, value }, index) => (
                                <div key={key} className="hero-in" style={delay(0.6 + index * 0.09)}>
                                    <dt className="inline font-semibold">&quot;{key}&quot;: </dt>
                                    <dd className="inline">
                                        {Array.isArray(value) ? (
                                            <>
                                                [
                                                {value.map((item, position) => (
                                                    <React.Fragment key={item}>
                                                        <Text>{item}</Text>
                                                        {position < value.length - 1 && ', '}
                                                    </React.Fragment>
                                                ))}
                                                ]
                                            </>
                                        ) : (
                                            <Text>{value}</Text>
                                        )}
                                        {index < response.length - 1 && ','}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <span>{'}'}</span>
                    </div>
                </figure>
            </div>
        </section>
    )
}

export default Header
