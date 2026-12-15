"use client"

import Lenis from 'lenis'
import { useEffect } from 'react'
import { markHeroIntroDone } from './Atoms/heroIntro'

const HEADER_OFFSET = 80

/** Gentle ease-out used for in-page anchor jumps (never for wheel input). */
const anchorEasing = (t: number) => 1 - Math.pow(1 - t, 4)

/**
 * Smooth (inertial) scrolling for the whole site.
 * - Uses native scrolling under the hood, so sticky/IntersectionObserver/scroll anchoring keep working.
 * - Honours prefers-reduced-motion through Lenis' `respectReducedMotion` (default true).
 * - Handles in-page anchors itself (instead of Lenis' `anchors` option) so the fixed navbar
 *   offset is applied exactly once and the browser's default jump doesn't race the animation.
 * - Re-aligns deep links (`/#skill`) once fonts and images settle.
 */
const SmoothScroll = () => {
    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: true,
            // Damping instead of a fixed duration: each wheel tick only nudges the
            // target, so continuous scrolling blends into one long glide instead of
            // restarting a catch-up tween (which is what made it feel steppy).
            // 0.075 is smoother than the 0.1 default but still tracks the input.
            lerp: 0.075,
            smoothWheel: true,
            wheelMultiplier: 1,
            // Touch devices keep their native inertia, which already feels smooth
            // and stays in sync with the OS.
            syncTouch: false,
            allowNestedScroll: true,
            autoResize: true,
        })

        const cleanups: Array<() => void> = [() => lenis.destroy()]

        /** Absolute scroll position that leaves the target just below the fixed navbar. */
        const positionFor = (hash: string) => {
            const target = hash === '#top' ? document.documentElement : document.querySelector(hash)
            if (!target) return null
            return Math.max(0, window.scrollY + target.getBoundingClientRect().top - HEADER_OFFSET)
        }

        const onClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

            const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
            if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

            const url = new URL(anchor.href, window.location.href)
            if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return

            const hash = decodeURIComponent(url.hash)
            const top = positionFor(hash)
            if (top === null) return

            // Capture phase: stop the browser's own jump, then animate with Lenis.
            event.preventDefault()
            // Never let the hero entrance replay because of an in-page navigation.
            markHeroIntroDone()
            lenis.scrollTo(top, { duration: 1.1, easing: anchorEasing })
            window.history.pushState(null, '', hash)
        }

        document.addEventListener('click', onClick, { capture: true })
        cleanups.push(() => document.removeEventListener('click', onClick, { capture: true }))

        if (window.location.hash) {
            // The target may move while webfonts/images load, so re-align once the layout is stable.
            let userScrolled = false
            const markScrolled = () => {
                userScrolled = true
            }

            const realign = () => {
                if (userScrolled) return
                const hash = decodeURIComponent(window.location.hash)
                const top = positionFor(hash)
                if (top === null) return
                lenis.scrollTo(top, { immediate: true })
            }

            window.addEventListener('wheel', markScrolled, { passive: true, once: true })
            window.addEventListener('touchstart', markScrolled, { passive: true, once: true })
            cleanups.push(
                () => window.removeEventListener('wheel', markScrolled),
                () => window.removeEventListener('touchstart', markScrolled),
            )

            const firstPass = window.setTimeout(realign, 250)
            const lastPass = window.setTimeout(realign, 900)
            cleanups.push(() => window.clearTimeout(firstPass), () => window.clearTimeout(lastPass))

            document.fonts?.ready.then(realign).catch(() => { })
            window.addEventListener('load', realign, { once: true })
            cleanups.push(() => window.removeEventListener('load', realign))
        }

        return () => cleanups.forEach((cleanup) => cleanup())
    }, [])

    return null
}

export default SmoothScroll
