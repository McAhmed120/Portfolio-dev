import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { SiNodedotjs } from "react-icons/si";
import { LuGraduationCap } from "react-icons/lu";
import fadhakkerImg from "@/public/fadhakker.png";
import chattyImg from "@/public/chatty.png";
import symfonyImg from "@/public/symfonyImg.png";
import cosmeticstoreImg from "@/public/cosmeticstore.png";
import flixiImg from "@/public/flixi.png";
import studentsystemImg from "@/public/studentsystem.png";
import wordanalyticsImg from "@/public/wordanalytics.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Student, Computer Science at ISET Zaghouan",
    location: "Tunisia",
    description:
      "I have begun studying computer science and have covered the fundamentals of programming and algorithms.",
    icon: React.createElement(LuGraduationCap),
    date: "2022 - 2026",
  },
  {
    title: "Progress Group ",
    location: "Tunis, Tunisia",
    description:
      "I worked as a web developer intern at Progress Group. I learned about web development and software engineering .",
    icon: React.createElement(CgWorkAlt),
    date: "JAN 2023 - FEB 2023",
  },
  {
    title: "Progress Group | |  Intern",
    location: "Tunis, Tunisia",
    description:
      " I worked as a software developer intern at a startup.  I worked as a fullstack javascript developer .",
    icon: React.createElement(SiNodedotjs),
    date: "JAN 2025 - FEB 2025",
  },
    {
    title: "The Circle Care | |  Internship",
    location: "Cairo, Egypt",
    description:
      " I worked as a software developer intern at a startup. I worked as a python developer.",
    icon: React.createElement(SiNodedotjs),
    date: "JUN 2025 - AUG 2025",
  },
] as const;

export const projectsData = [
  {
    title: "BonsRestes Bio ",
    description:
      "BonsRestes Bio is a premium cosmetic and health care store offering high-quality products to enhance beauty, wellness, and self-care.",
    tags: ["React", "Node.Js", "Tailwind CSS","MongoDB", ,"Vite","Daisy/ui"],
    imageUrl: cosmeticstoreImg,
    url: "#",
  },
  {
    title: "Student System - CRUD application",
    description:
      "A Simple CRUD Application made it with, SpringBoot, React, and designed with Bootstrap to manage students.",
    tags: ["SpringBoot", "Javascript", "React", "Bootstrap", "Vite"],
    imageUrl: studentsystemImg,
    url: "#",
  },
  {
    title: "Flixi  - Movie application",
    description:
      "A Movie web application built with React and Express and designed with Tailwind It allows users to see all movie, tv shows the actors.",
    tags: ["React", "Express", "Node.js","MongoDB","Vite","Tailwind CSS"],
    imageUrl: flixiImg,
    url: "#",
  },
] as const;

export const skillsData = [
  "JAVA",
  "Spring Boot",
  "Spring Data JPA",
  "Spring Security",
  "Hibernate",
  "Maven",
  "Gradle",
  "SQL",
  "PL/SQL",
  "RESTful API",
  "OracleDB",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "HTML",
  "CSS",
  "GO",
  "JavaScript",
  "TypeScript",
  "JQuery",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Tailwind CSS",
  "Bootstrap",
  "Git",
  "GitHub",
  "Docker",
  "POSTMAN",
  "MongoDB",
  "C",
  "PHP",
  "Symfony",
  
] as const;
