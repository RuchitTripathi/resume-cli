#!/usr/bin/env node

const boxen = require("boxen");
const chalk = require("chalk");

const primary = chalk.hex("#00ff00"); 
const secondary = chalk.hex("#00ffff"); 
const tertiary = chalk.hex("#ffff00");
const gray = chalk.gray;
const white = chalk.white;

// Resume Data
const data = {
  header: {
    name: chalk.bold.green("             Ruchit Tripathi"),
    title: chalk.white("       Full Stack Developer | ML Enthusiast"),
  },
  
  bio: white(
    "Passionate developer building scalable backend systems and AI-driven solutions.\n" +
    "Experienced in React, Node.js, and Cloud Architecture."
  ),
  
  // Work Experience [cite: 12, 13, 17, 18, 22, 23]
  work: [
    {
      company: secondary("AVA Consultancy Services"),
      role: white("Full Stack Developer"),
      date: gray("Jan 2025 - Present"),
    },
    {
      company: secondary("Ernst and Young"),
      role: white("Data Analyst Intern"),
      date: gray("Feb 2024 - Apr 2024"),
    },
    {
      company: secondary("Greenko Group"),
      role: white("ML Engineer Intern"),
      date: gray("Nov 2023 - Dec 2023"),
    },
  ],

  // Skills [cite: 5, 6, 7, 9]
  skills: {
    languages: tertiary("C/C++, Java, Python, JavaScript"),
    stack: tertiary("React.js, Node.js, Express.js, MongoDB, MySQL"),
    devops: tertiary("Docker, Kubernetes, Git, AWS"),
  },

  // Education 
  education: {
    school: secondary("VIT Vellore"),
    degree: white("B.Tech CSE (CGPA: 8.33)"),
  },

  // Links [cite: 3, 4]
  links: {
    linkedin: gray("https://linkedin.com/in/") + primary("ruchit-tripathi-b57849231"),
    github: gray("https://github.com/") + primary("RuchitTripathi"),
    email: gray("mailto:") + primary("ruchittripathi21@gmail.com"),
  },
  
  npx: chalk.red("npx ruchit-tripathi-b57849231"),
};

const label = (text) => chalk.white.bold(text.padEnd(10));

const newline = "\n";
const output =
  // Header
  `${data.header.name}` + newline +
  `${data.header.title}` + newline + newline +
  
  // Bio
  `${data.bio}` + newline + newline +
  
  // Work Experience section
  chalk.bold.underline("Experience") + newline +
  `${data.work[0].company} - ${data.work[0].role} ${data.work[0].date}` + newline +
  `${data.work[1].company} - ${data.work[1].role}   ${data.work[1].date}` + newline +
  `${data.work[2].company} - ${data.work[2].role}     ${data.work[2].date}` + newline + newline +
  
  // Skills section
  chalk.bold.underline("Skills") + newline +
  `${label("Languages")} ${data.skills.languages}` + newline +
  `${label("Stack")} ${data.skills.stack}` + newline +
  `${label("DevOps")} ${data.skills.devops}` + newline + newline +

  // Education section
  chalk.bold.underline("Education") + newline +
  `${data.education.school} - ${data.education.degree}` + newline + newline +

  // Connect section
  chalk.bold.underline("Connect") + newline +
  `${label("LinkedIn")} ${data.links.linkedin}` + newline +
  `${label("GitHub")} ${data.links.github}` + newline +
  `${label("Email")} ${data.links.email}` + newline + newline +
  
  // Card
  `${label("Card")} ${data.npx}`;

console.log(
  boxen(output, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "green",
    title: "Resume",
    titleAlignment: "center",
  })
);