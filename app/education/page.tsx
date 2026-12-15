"use client";

import { useRouter } from "next/navigation";
import React, { Suspense } from "react";
import { motion } from "motion/react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { HiOutlineAcademicCap, HiOutlineCalendar, HiOutlineLocationMarker } from "react-icons/hi";
import IconButton from "../components/Atoms/IconButton";
import { educationInfo } from "@/assects/assets";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

const EducationPageContent = () => {
  const router = useRouter();

  return (
    <main className="relative isolate min-h-screen w-full overflow-x-clip px-5 py-10 text-[var(--font-color)] sm:px-8 lg:px-[10%] lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 -z-10 size-80 rounded-full bg-[var(--accent)]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 -z-10 size-72 rounded-full bg-[var(--accent)]/5 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
      >
        <IconButton
          variant="outline"
          onClick={() => router.back()}
          className="gap-2 border-[var(--border)] px-5 py-3 text-[var(--font-color)] hover:border-[var(--accent)]/60 hover:bg-[var(--card-bg)]"
        >
          <IoMdArrowRoundBack className="text-lg" aria-hidden="true" />
          <span>Go Back</span>
        </IconButton>
        <div className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)]/60 px-4 py-2 text-sm text-[var(--muted)] sm:inline-flex">
          <HiOutlineAcademicCap className="text-[var(--accent)]" aria-hidden="true" />
          <span>{educationInfo.length} milestones</span>
        </div>
      </motion.div>

      <div className="mx-auto mt-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-sm">
            Academic Journey
          </p>
          <h1 className="mt-3 font-changa-one text-4xl leading-tight sm:text-5xl lg:text-6xl">
            My <span className="text-[var(--accent)]">Education</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            The academic foundation behind my engineering mindset — built on curiosity, discipline,
            and a passion for problem-solving.
          </p>
        </motion.div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 hidden w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent md:block"
          />
          <div className="space-y-6">
            {educationInfo.map((item, index) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: easeOut }}
                className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)]/70 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-[var(--card-shadow)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:ml-10 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-10 hidden size-4 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)] md:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-[var(--accent)]/10 blur-2xl transition duration-300 group-hover:bg-[var(--accent)]/15"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      {item.field}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
                      {item.degree}
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
                      <span className="inline-flex items-center gap-2">
                        <HiOutlineAcademicCap className="text-[var(--accent)]" aria-hidden="true" />
                        <span className="font-medium text-[var(--font-color)]/85">{item.institution}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <HiOutlineLocationMarker className="text-[var(--accent)]" aria-hidden="true" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <HiOutlineCalendar className="text-[var(--accent)]" aria-hidden="true" />
                        {item.period}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="inline-flex items-center rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-semibold text-[var(--accent)]">
                      {item.result}
                    </span>
                    <span className="hidden font-changa-one text-5xl leading-none text-[var(--accent)]/[0.07] sm:block">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center text-sm text-[var(--muted)]"
        >
          Want to know more about my journey?{" "}
          <button
            onClick={() => router.push("/#contact")}
            className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition hover:decoration-[var(--accent)]"
          >
            Let&apos;s talk
          </button>
          .
        </motion.p>
      </div>
    </main>
  );
};

const page = () => (
  <Suspense fallback={null}>
    <EducationPageContent />
  </Suspense>
);

export default page;
