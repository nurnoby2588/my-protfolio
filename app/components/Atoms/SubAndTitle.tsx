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
        <>
            {subTitle && (
                <motion.p
                    initial={{ y: -16, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`text-center mb-2 text-base sm:text-lg font-ovo ${style}`}>{subTitle}</motion.p>
            )}
            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`text-center text-4xl sm:text-5xl font-changa-one ${desc ? '' : 'mb-10 sm:mb-14'} ${style}`}>{title}</motion.h2>
            {desc && (
                <motion.p
                    initial={{ y: -16, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`font-ovo text-center max-w-2xl mx-auto mt-5 mb-12 ${style}`}>{desc}</motion.p>
            )}
        </>
    )
}

export default SubAndTitle