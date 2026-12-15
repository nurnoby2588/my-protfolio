"use client"

import asstects from "@/assects/assets"
import Image from "next/image"
import { motion, useReducedMotion } from "motion/react"
import React, { useEffect, useState } from "react"
import { FiMenu, FiSun, FiX } from "react-icons/fi"
import { IoMoonOutline } from "react-icons/io5"

type NavbarProps = {
    onToggleTheme: () => void
}

const links = [
    { id: "home", name: "Home" },
    { id: "about", name: "About" },
    { id: "services", name: "Services" },
    { id: "skill", name: "Skills" },
    { id: "work", name: "Work" },
]

const sectionIds = [...links.map((link) => link.id), "contact"]

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"

const iconButton = `flex size-10 items-center justify-center rounded-full text-xl cursor-pointer transition-colors hover:bg-[var(--card-bg-hover)] ${focusRing}`

const Navbar: React.FC<NavbarProps> = ({ onToggleTheme }) => {
    const [active, setActive] = useState("home")
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const reduceMotion = useReducedMotion()

    useEffect(() => {
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter((section): section is HTMLElement => section !== null)

        // Section offsets are measured in batches, never inside the scroll
        // handler: reading getBoundingClientRect() for every section on every
        // scroll frame forces layout and is the classic cause of scroll jank.
        let offsets: number[] = []
        const measure = () => {
            offsets = sections.map((section) => section.getBoundingClientRect().top + window.scrollY)
        }

        let ticking = false
        let lastActive = 'home'
        let lastScrolled = false

        const update = () => {
            ticking = false
            const y = window.scrollY

            const nextScrolled = y > 24
            if (nextScrolled !== lastScrolled) {
                lastScrolled = nextScrolled
                setScrolled(nextScrolled)
            }

            let current = 'home'
            for (let index = 0; index < sections.length; index += 1) {
                if (offsets[index] - 160 <= y) current = sections[index].id
            }
            // Only re-render when the active item actually changes.
            if (current !== lastActive) {
                lastActive = current
                setActive(current)
            }
        }

        const onScroll = () => {
            if (ticking) return
            ticking = true
            requestAnimationFrame(update)
        }

        const remeasure = () => {
            measure()
            onScroll()
        }

        measure()
        update()

        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', remeasure)
        // Webfonts and late images shift section positions; re-measure once they settle.
        const settleTimers = [window.setTimeout(remeasure, 400), window.setTimeout(remeasure, 1400)]
        document.fonts?.ready.then(remeasure).catch(() => { })
        window.addEventListener('load', remeasure, { once: true })

        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', remeasure)
            window.removeEventListener('load', remeasure)
            settleTimers.forEach((timer) => window.clearTimeout(timer))
        }
    }, [])

    useEffect(() => {
        if (!open) return
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open])

    return (
        <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
            <nav
                aria-label="Main"
                className={`relative mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border py-2 pl-3 pr-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${scrolled || open
                    ? "border-[var(--border)] bg-[var(--nav-bg)] shadow-lg shadow-black/5"
                    : "border-transparent"
                    }`}
            >
                <a href="#home" aria-label="Nurnoby Rahaman, home" className={`flex min-w-0 items-center gap-3 rounded-lg ${focusRing}`}>
                    {/* The logo file has empty space around the mark, so the image is drawn larger than its box */}
                    <span className="relative block h-12 w-14 shrink-0">
                        <Image
                            src={asstects.nurlogo}
                            alt=""
                            className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-28 max-w-none -translate-x-[43%] -translate-y-1/2"
                        />
                    </span>
                    <span className="flex min-w-0 flex-col border-l border-[var(--border)] pl-3 leading-tight">
                        <span className="truncate text-sm font-bold sm:text-base">Nurnoby Rahaman</span>
                        <span className="truncate text-xs text-[var(--muted)]">Full Stack Developer</span>
                    </span>
                </a>

                <ul className="relative hidden items-center lg:flex">
                    {links.map((link) => {
                        const isActive = active === link.id
                        return (
                            <li key={link.id}>
                                <a
                                    href={`#${link.id}`}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${focusRing} ${isActive ? "text-[var(--bg)]" : "opacity-75 hover:opacity-100"
                                        }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            aria-hidden="true"
                                            className="absolute inset-0 rounded-full bg-[var(--font-color)]"
                                            transition={reduceMotion
                                                ? { duration: 0 }
                                                : { type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                                        />
                                    )}
                                    <span className="relative">{link.name}</span>
                                </a>
                            </li>
                        )
                    })}
                </ul>

                <div className="flex items-center gap-1 sm:gap-2">
                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label="Toggle color theme"
                        className={iconButton}
                    >
                        {/* CSS-driven so the icon is correct on the first paint, before hydration. */}
                        <IoMoonOutline aria-hidden="true" className="dark:hidden" />
                        <FiSun aria-hidden="true" className="hidden dark:block" />
                    </button>
                    <a
                        href="#contact"
                        className={`hidden rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 sm:block ${focusRing}`}
                    >
                        Contact me
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        className={`${iconButton} lg:hidden`}
                    >
                        {open ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </nav>

            <div
                id="mobile-menu"
                className={`mx-auto mt-2 max-w-5xl origin-top rounded-3xl border border-[var(--border)] bg-[var(--input-bg)] p-3 shadow-xl transition-all duration-300 motion-reduce:transition-none lg:hidden ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                    }`}
            >
                <ul>
                    {[...links, { id: "contact", name: "Contact me" }].map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                onClick={() => setOpen(false)}
                                className={`block rounded-2xl px-4 py-3 font-medium ${focusRing} ${active === link.id ? "bg-[var(--font-color)] text-[var(--bg)]" : ""}`}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    )
}

export default Navbar