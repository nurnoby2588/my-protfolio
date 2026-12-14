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
    const [text, setText] = useState(phrases[0] ?? "")
    const [deleting, setDeleting] = useState(false)
    const [reducedMotion, setReducedMotion] = useState(false)

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)")
        const update = () => setReducedMotion(query.matches)

        update()
        query.addEventListener("change", update)
        return () => query.removeEventListener("change", update)
    }, [])

    useEffect(() => {
        const phrase = phrases[phraseIndex] ?? ""

        if (reducedMotion) {
            setText(phrase)
            return
        }

        let timer: ReturnType<typeof setTimeout>

        if (!deleting && text === phrase) {
            timer = setTimeout(() => setDeleting(true), holdDuration)
        } else if (deleting && text === "") {
            setDeleting(false)
            setPhraseIndex((index) => (index + 1) % phrases.length)
        } else {
            timer = setTimeout(
                () => setText(phrase.slice(0, text.length + (deleting ? -1 : 1))),
                deleting ? deleteSpeed : typeSpeed,
            )
        }

        return () => clearTimeout(timer)
    }, [text, deleting, phraseIndex, phrases, reducedMotion, typeSpeed, deleteSpeed, holdDuration])

    return (
        <span className={className}>
            <span aria-hidden="true">{text}</span>
            <span aria-hidden="true" className="typewriter-caret" />
            <span className="sr-only">{phrases.join(", ")}</span>
        </span>
    )
}

export default Typewriter
