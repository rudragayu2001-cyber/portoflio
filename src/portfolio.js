/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 1600
};

// Summary And Greeting Section

const illustration = {
  animated: true
};

const greeting = {
  username: "Gayatri Shridhar Kapse",
  title: "Hi, I'm Gayatri Shridhar Kapse",
  subTitle: emoji(
    "Software Development Engineer in Bangalore building large-scale search, autosuggest and personalisation at Instamart (Swiggy). I work on backend systems, Redis caching, ML-serving integration, relevance tuning and production rollouts — with strong experience in distributed systems, latency optimisation and reliable releases. 🚀"
  ),
  resumeLink: "",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  linkedin: "https://www.linkedin.com/in/gayatri-shridhar-kapse",
  gmail: "rudragayu2001@gmail.com",
  display: true
};

// Skills Section

const skillsSection = {
  title: "Engineering Superpowers",
  subTitle:
    "BACKEND ENGINEER SPECIALIZING IN LARGE-SCALE SEARCH, PERSONALISATION, DISTRIBUTED CACHING AND PRODUCTION OPERATIONS",
  skills: [
    emoji(
      "⚡ Own Instamart Search and Autosuggest across discovery, suggest and orchestrator services — AS personalisation, contextual search, filters and HC/MC/LC relevance."
    ),
    emoji(
      "⚡ Design and tune search backends with Redis caching, Elasticsearch/OpenSearch, Databricks pipelines and ML-serving integration at production scale."
    ),
    emoji(
      "⚡ Ship reliable releases with canaries, experiments, monitoring (Grafana/Eagleeye), SLTs/regressions and end-to-end incident ownership on-call."
    )
  ],

  softwareSkills: [
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Go",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Redis",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "Databases",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Spring Boot",
      fontAwesomeClassname: "fas fa-leaf"
    }
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Indian Institute of Technology Mandi",
      logo: require("./assets/images/iit_mandi.png"),
      subHeader: "B.Tech - School of Computing and Engineering Department",
      duration: "2020 - 2024",
      desc: "Mandi, Himachal Pradesh — core computer science foundations and applied data systems.",
      descBullets: [
        "DSA, Operating Systems, OOPS, Computer Networks and Computer Organization.",
        "Deep Learning, Data Science (1–3), Linear Algebra and related coursework."
      ]
    }
  ]
};

// Your top proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Backend & Search Systems",
      progressPercentage: "92%"
    },
    {
      Stack: "Distributed Systems & Caching",
      progressPercentage: "90%"
    },
    {
      Stack: "Data/ML Pipelines",
      progressPercentage: "85%"
    },
    {
      Stack: "Production Operations",
      progressPercentage: "88%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Software Developer I",
      company: "Instamart - Swiggy",
      companylogo: require("./assets/images/logo.png"),
      date: "July 2024 - Present",
      desc: "Bangalore — search, autosuggest and personalisation for Instamart at scale.",
      descBullets: [
        "Worked on Instamart Search and Autosuggest with focus on AS personalisation, contextual search/discovery, search page filters and HC-MC-LC across im-discovery-service, im-suggest-service and im-search-orchestrator.",
        "Implemented HC/MC/LC relevance and ranking changes; integrated Redis caching, ML-serving, experimentation (canaries, XPs) and production monitoring (metrics, logs, alerts).",
        "Managed end-to-end deployments (CMRs, IMDS/IMSS/IMSO releases, 0-1-10-full canaries) and debugged latency with Grafana/Eagleeye.",
        "Built Databricks jobs for personalisation backfills, scaled shared Redis clusters, and maintained unit tests, SLTs and E2E regressions while owning on-call incidents."
      ]
    },
    {
      role: "SDE Intern",
      company: "Ace Online",
      companylogo: require("./assets/images/ace.png"),
      date: "Jan 2023 - July 2023",
      desc: "Hyderabad — Java/Spring Boot microservices for the Ace Online product.",
      descBullets: [
        "Contributed to Ace Online using Java and Spring Boot, implementing enhancements and maintaining microservices aligned with product requirements.",
        "Ensured code quality through unit testing (JUnit, Mockito) and improved maintainability with UML documentation for microservices."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects */

const openSource = {
  showGithubProfile: "false",
  display: false
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Projects",
  subtitle:
    "Selected engineering and ML projects spanning deep learning, computer vision and backend systems.",
  projects: [
    {
      image: require("./assets/images/gait_recog.jpg"),
      projectName: "Gait Recognition (AI/ML)",
      projectDesc:
        "Built a deep learning model for human identification using gait patterns with a CNN-based encoder-decoder architecture. End-to-end pipeline for data processing, GPU training (CUDA) and evaluation; optimized with MSE and triplet loss, reaching ~90% accuracy.",
      footerLink: []
    }
  ],
  display: true
};

// Achievement Section

const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle:
    "Certifications and continuous learning across backend engineering, microservices and data systems.",
  achievementsCards: [
    {
      title: "Microservices with Spring Boot",
      subtitle:
        "Microservices with Spring Boot, Spring Cloud, Docker and Kubernetes — Udemy.",
      image: require("./assets/images/springboot.webp"),
      imageAlt: "Spring Boot Certification",
      footerLink: []
    },
    {
      title: "Tools of The Trade: Linux and SQL",
      subtitle:
        "Google certification strengthening practical Linux/Unix and SQL foundations for software engineering workflows.",
      image: require("./assets/images/linux2.png"),
      imageAlt: "Linux Logo",
      footerLink: [
        {
          name: "Google",
          url: "https://coursera.org/share/4dbe20193ca2ae3dc3c01ed7479424c2"
        }
      ]
    }
  ],
  display: true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "Engineering notes, architecture learnings and experiments from building reliable software.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Sections

const talkSection = {
  title: "Talks",
  subtitle: emoji("I enjoy sharing practical engineering learnings with the community."),
  talks: [],
  display: false
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "Conversations on software engineering and technology.",
  podcast: [],
  display: false
};

const contactInfo = {
  title: emoji("Let's Build Something Great ☎️"),
  subtitle:
    "Have an opportunity, collaboration idea or engineering problem to discuss? My inbox is open.",
  number: "+91-8623916561",
  email_address: "rudragayu2001@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = false;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
