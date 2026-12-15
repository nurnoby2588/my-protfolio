"use client"

import { useEffect, useState } from "react"

type TypewriterProps = {
    phrases: string[]
    typeSpeed?: number
    deleteSpeed?: number
    holdDuration?: number
    className?: string
}

const Typewriter = ({
    phrases,
    typeSpeed = 55,
    deleteSpeed = 28,
    holdDuration = 2100,
    className = "",
}: TypewriterProps) => {
    const [phraseIndex, setPhraseIndex] = useState(0)
    // Only the visible length lives in state: the text itself is derived, so a
    // new phrase always starts from the same, predictable position.
    const [length, setLength] = useState(phrases[0]?.length ?? 0)
    const [deleting, setDeleting] = useState(false)
    const [reducedMotion, setReducedMotion] = useState(false)

    const phrase = phrases[phraseIndex] ?? ""

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)")
        const update = () => setReducedMotion(query.matches)

        update()
        query.addEventListener("change", update)
        return () => query.removeEventListener("change", update)
    }, [])

    useEffect(() => {
        if (reducedMotion) return

        const doneTyping = length >= phrase.length
        const doneDeleting = length <= 0

        // Every state change happens inside the timer so React never runs a
        // cascading synchronous update from the effect body.
        const delay = deleting ? (doneDeleting ? 240 : deleteSpeed) : doneTyping ? holdDuration : typeSpeed

        const timer = setTimeout(() => {
            if (deleting) {
                if (!doneDeleting) {
                    setLength((value) => value - 1)
                    return
                }
                setDeleting(false)
                setPhraseIndex((index) => (index + 1) % phrases.length)
                return
            }

            if (!doneTyping) {
                setLength((value) => value + 1)
                return
            }
            setDeleting(true)
        }, delay)

        return () => clearTimeout(timer)
    }, [deleting, length, phrase, phrases.length, reducedMotion, typeSpeed, deleteSpeed, holdDuration])

    const visibleText = reducedMotion ? (phrases[0] ?? "") : phrase.slice(0, length)

    return (
        <span className={className}>
            <span aria-hidden="true">{visibleText}</span>
            <span aria-hidden="true" className="typewriter-caret" />
            <span className="sr-only">{phrases.join(", ")}</span>
        </span>
    )
}

export default Typewriter
