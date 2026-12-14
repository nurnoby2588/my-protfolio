/**
 * The hero entrance (word/row rise) is pure CSS, so it can restart if the subtree is
 * re-created or the browser re-composites it (e.g. Next re-rendering on a history
 * update, or Safari restarting filtered animations on scroll).
 *
 * Once the intro has played we flag the document, and the CSS in globals.css turns
 * the entrance animations off. A real reload starts with a clean <html>, so the
 * intro still plays on first load.
 */
export const HERO_INTRO_DONE = 'hero-intro-done'

export const markHeroIntroDone = () => {
    if (typeof document === 'undefined') return
    document.documentElement.classList.add(HERO_INTRO_DONE)
}

export const hasPlayedHeroIntro = () => {
    if (typeof document === 'undefined') return false
    return document.documentElement.classList.contains(HERO_INTRO_DONE)
}
