"use client"

import React from 'react'
import { MotionConfig, motion, type Variants } from "motion/react"

type SubAndTitleProps = {
    subTitle?: string
    title: string,
    desc?: string,
    style?: string;
}

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const rise = (delay: number): Variants => ({
    hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.6, ease: easeOut, delay },
    },
})

const SubAndTitle: React.FC<SubAndTitleProps> = ({ subTitle, title, desc, style = '' }) => {
    return (
        <MotionConfig reducedMotion="user">
            <div className={`mx-auto max-w-3xl text-center ${desc ? 'mb-12 sm:mb-14' : 'mb-10 sm:mb-14'} ${style}`}>
                {subTitle && (
                    <motion.p
                        variants={rise(0)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                        className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-sm"
                    >
                        {subTitle}
                    </motion.p>
                )}
                <motion.h2
                    variants={rise(0.07)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                    className="font-changa-one text-4xl leading-tight text-balance sm:text-5xl"
                >
                    {title}
                </motion.h2>
                {desc && (
                    <motion.p
                        variants={rise(0.14)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                        className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] text-pretty sm:text-base sm:leading-8"
                    >
                        {desc}
                    </motion.p>
                )}
            </div>
        </MotionConfig>
    )
}

export default SubAndTitle
