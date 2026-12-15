"use client";

import { useRouter } from "next/navigation";
import React, { Suspense } from "react";
import { motion } from "motion/react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineOfficeBuilding } from "react-icons/hi";
import { BsBriefcase } from "react-icons/bs";
import IconButton from "../components/Atoms/IconButton";
import SubAndTitle from "../components/Atoms/SubAndTitle";
import { experienceInfo } from "@/assects/assets";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ExperiencePageContent = () => {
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
          <BsBriefcase className="text-[var(--accent)]" aria-hidden="true" />
          <span>{experienceInfo.length} roles</span>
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
            Career Journey
          </p>
          <h1 className="mt-3 font-changa-one text-4xl leading-tight sm:text-5xl lg:text-6xl">
            My <span className="text-[var(--accent)]">Experience</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            A hands-on journey of building real products, solving practical problems, and growing
            through every team and challenge.
          </p>
        </motion.div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 hidden w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent md:block"
          />
          <div className="space-y-6">
            {experienceInfo.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.period}`}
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
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-[var(--accent)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        {item.type}
                      </span>
                      {index === 0 && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
                          <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          Current role
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
                      {item.role}
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
                      <span className="inline-flex items-center gap-2">
                        <HiOutlineOfficeBuilding className="text-[var(--accent)]" aria-hidden="true" />
                        <span className="font-medium text-[var(--font-color)]/85">{item.company}</span>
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
                  <div className="hidden font-changa-one text-6xl leading-none text-[var(--accent)]/[0.07] sm:block">
                    0{index + 1}
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                  {item.summary}
                </p>

                <div className="mt-7 grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border)]/70 bg-[var(--bg)]/35 p-5">
                    <h3 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--font-color)]">
                      <span className="h-px w-5 bg-[var(--accent)]" aria-hidden="true" />
                      Key Responsibilities
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[var(--border)]/70 bg-[var(--bg)]/35 p-5">
                    <h3 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--font-color)]">
                      <span className="h-px w-5 bg-emerald-400" aria-hidden="true" />
                      Key Achievements
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {item.achievements.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-400"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent)]/40 hover:text-[var(--font-color)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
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
          Want the full story?{" "}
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
    <ExperiencePageContent />
  </Suspense>
);

export default page;
