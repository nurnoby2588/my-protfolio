"use client"

import React from 'react'
import { motion } from "motion/react"

type SubAndTitleProps = {
    subTitle?: string
    title: string,
    desc?: string,
    style?: string;
}

const SubAndTitle: React.FC<SubAndTitleProps> = ({ subTitle, title, desc, style = '' }) => {
    return (
        <div className={`mx-auto max-w-3xl text-center ${desc ? 'mb-12 sm:mb-14' : 'mb-10 sm:mb-14'} ${style}`}>
            {subTitle && (
                <motion.p
                    initial={{ y: -14, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-sm"
                >
                    {subTitle}
                </motion.p>
            )}
            <motion.h2
                initial={{ y: -18, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="font-changa-one text-4xl leading-tight sm:text-5xl"
            >
                {title}
            </motion.h2>
            {desc && (
                <motion.p
                    initial={{ y: -14, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.16 }}
                    className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8"
                >
                    {desc}
                </motion.p>
            )}
        </div>
    )
}

export default SubAndTitle
