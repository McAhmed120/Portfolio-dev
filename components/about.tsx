"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3 text-lg text-neutral-800 dark:text-neutral-200">
        I am currently pursuing a degree in{" "}
        <span className="font-bold text-neutral-900 dark:text-white">Information Systems Development</span>, with graduation expected next year.
        <br />
        My main focus is{" "}
        <span className="font-bold text-neutral-900 dark:text-white">Fullstack Engineering</span>, where I design systems and solve complex technical challenges.
        I have experience with <span className="font-semibold text-neutral-900 dark:text-white">Spring Boot</span>, <span className="font-semibold text-neutral-900 dark:text-white">Express</span>, and <span className="font-semibold text-neutral-900 dark:text-white">Node.js</span>, and I have worked with databases including
        <span className="font-bold text-neutral-900 dark:text-white"> MySQL, MongoDB, PostgreSQL, and OracleDB</span>.
        <br />
        I also enjoy working with frontend frameworks such as <span className="font-semibold text-neutral-900 dark:text-white">React</span> and <span className="font-semibold text-neutral-900 dark:text-white">Next.js</span>, aiming to become a more well-rounded developer.
        <br />
        I am always eager to learn new technologies and improve my skills. Currently, I am seeking a <span className="font-bold text-neutral-900 dark:text-white">full-time position</span> as a software developer.
      </p>

      <p className="text-lg text-neutral-800 dark:text-neutral-200">
        <span className="italic text-neutral-900 dark:text-white">When I'm not coding</span>, I enjoy exploring new subjects and broadening my knowledge beyond technology.
        <span className="font-bold text-neutral-900 dark:text-white"> I am passionate about continuous learning and actively seek opportunities for growth.</span>
      </p>
    </motion.section>
  );
}
