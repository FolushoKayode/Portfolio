import {
  BarChart2,
  Brain,
  Users,
  Lightbulb,
} from "lucide-react";

export const siteConfig = {
  name: "Folusho Kayode",
  role: "Business Analysis | Data Analytics | Artificial Intelligence",
  email: "folushoakinnawo@gmail.com",
  linkedin: "https://www.linkedin.com/in/folushokayode/",
  github: "https://github.com/FolushoKayode",
  resume: "/Folusho_Kayode_Resume.pdf",
};

export const heroData = {
  headline: "Business Analysis | Data Analytics | Artificial Intelligence",
  subheadline:
    "I connect business needs with data and technology, clarifying problems, uncovering useful insights, and helping teams improve processes and make informed decisions. I leverage analytics and AI to address practical business challenges.",
};

export const aboutData = {
  title: "About Me",
  content: [
    "I'm an experienced technology professional whose work spans business processes, systems, data, and software delivery. Across banking, financial services, and technology, I've worked with cross-functional teams to clarify needs, validate workflows, and improve how solutions support the people who use them.",
    "With a Master of Business Analytics and Artificial Intelligence from Ontario Tech University, I combine business analysis with data-driven thinking, applying analytics and emerging AI responsibly to identify practical opportunities, improve processes, and support better decisions.",
  ],
  whatIBring: [
    {
      title: "Business Understanding",
      description: "Translating business needs into clear requirements and practical technology solutions.",
      icon: Users,
    },
    {
      title: "Analytical Thinking",
      description: "Analyzing data to uncover patterns, generate insights, and support informed decision-making.",
      icon: BarChart2,
    },
    {
      title: "Practical AI Applications",
      description: "Leveraging AI tools to improve workflows, productivity, and business problem-solving.",
      icon: Brain,
    },
    {
      title: "Solution Validation",
      description: "Validating systems, data, and workflows to ensure solutions meet business requirements.",
      icon: Lightbulb,
    },
  ],
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  projectType?: "Group Project" | "Individual Project";
  skillTags?: string[];
  buttons: {
    label: string;
    link: string;
    type: "primary" | "secondary";
    isExternal?: boolean;
    isDownload?: boolean;
  }[];
};

export const projectsData: Project[] = [
  {
    id: "project-b",
    title: "AI, Upskilling and Affordability Analysis",
    description:
      "Applied statistical analysis and data visualization to assess AI adoption, job stability, workforce upskilling, and training affordability among middle-aged workers in Durham Region and the Greater Toronto Area, generating insights into workforce readiness and AI-driven transformation.",
    image: "/project-b.png",
    projectType: "Group Project",
    skillTags: [
      "Statistical Analysis",
      "Data Visualization",
      "Artificial Intelligence",
      "Business Analytics",
      "Data Storytelling",
    ],
    buttons: [
      {
        label: "View Presentation",
        link: "https://www.canva.com/design/DAG6wkKEAVE/GUX-oLZulfdQVNrY1tN5fw/edit?utm_content=DAG6wkKEAVE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
        type: "primary",
        isExternal: true,
      },
      {
        label: "View Data Story",
        link: "https://drive.google.com/file/d/1GpU-YefSyupSw3fmyvJ-IOU3ikAyf3o_/view?usp=sharing",
        type: "secondary",
        isExternal: true,
      },
    ],
  },
  {
    id: "project-e",
    title: "Litmus Multi-Strategy Algorithmic Trading Analytics Platform",
    description:
      "Evaluated algorithmic trading strategies using an interactive analytics platform built with Python, Backtrader, and Streamlit, applying historical backtesting, performance metrics, and data visualization to support comparative strategy analysis.",
    image: "/Project-ee.png",
    projectType: "Group Project",
    skillTags: [
      "Python",
      "Streamlit",
      "Backtrader",
      "Financial Analytics",
      "Data Visualization",
      "Strategy Backtesting",
    ],
    buttons: [
      {
        label: "View Presentation",
        link: "https://drive.google.com/file/d/1buRL43LrJxgPjlLrZA8dk605L7ZEWG3D/view?usp=sharing",
        type: "primary",
        isExternal: true,
      },
      {
        label: "View GitHub Notebook",
        link: "https://github.com/FolushoKayode/Litmus-Trading-Analytics-Platform-/blob/main/Backtestapp.ipynb",
        type: "secondary",
        isExternal: true,
      }, // Placeholder for local file
    ],
  },
  {
    id: "project-a",
    title: "Redesign of Florence Nightingale's Coxcomb Diagram",
    description:
      "Independently recreated and redesigned Florence Nightingale's historical mortality visualization using Python and Plotly, applying interactive data visualization and storytelling techniques to improve the interpretability and communication of complex historical data.",
    image: "/project-a.png",
    projectType: "Individual Project",
    skillTags: [
      "Python",
      "Plotly",
      "Interactive Data Visualization",
      "Data Storytelling",
      "Visual Design",
    ],
    buttons: [
      {
        label: "View Interactive Visualization",
        link: "/coxcomb.html",
        type: "primary",
        isExternal: true,
      },
      {
        label: "View GitHub Notebook",
        link: "https://github.com/FolushoKayode/Florence-Nightingale-Coxcomb-Redesign/blob/main/Redesign%20of%20Florence%20Nightingale's%20Coxcomb%20Diagram_Mofoluwasho%20Kayode.ipynb",
        type: "secondary",
        isExternal: true,
      },
    ],
  },
  {
    id: "project-c",
    title: "Wearables in Healthcare (Infographic)",
    description:
      "A persuasive infographic visualizing the transformation of healthcare from reactive to proactive through wearable technology.",
    image: "/project-c.png",
    buttons: [
      {
        label: "View Infographic",
        link: "https://www.canva.com/design/DAG4hpyCsdg/78fwUPPDF3N1vJ96QzcL2g/edit?utm_content=DAG4hpyCsdg&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
        type: "primary",
        isExternal: true,
      },
      {
        label: "View Iterations",
        link: "https://drive.google.com/file/d/1o7Kcr3uubTNyQ_ic3BcUgPJNtowIA1Jc/view?usp=sharing",
        type: "secondary",
        isExternal: true,
      }, // Placeholder for local file
    ],
  },
  {
    id: "project-d",
    title: "Gender Equity in STEM (Data Storyboard)",
    description:
      "A human-centered data story addressing gender equity in education, specifically focusing on the girl child in STEM.",
    image: "/project-d.png",
    buttons: [
      {
        label: "View Storyboard",
        link: "https://www.canva.com/design/DAG0921_Ogw/OU1uz2VQRvht3t5qxcSKVQ/edit?utm_content=DAG0921_Ogw&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
        type: "primary",
        isExternal: true,
      },
      {
        label: "View Project Details",
        link: "https://drive.google.com/file/d/1rGK-JMJACfSgF8pwgHf2STdnhwJ8xOga/view?usp=sharing",
        type: "secondary",
        isExternal: true,
      }, // Placeholder for local file
    ],
  },
  {
    id: "project-f",
    title: "Homelessness and Retail Performance Analysis",
    description:
      "Integrated three public datasets containing over 106,000 source records, applying data cleaning, transformation, multiple linear regression, and model validation to assess relationships between shelter usage, pedestrian traffic, and retail sales in Toronto.",
    image: "/Project-ff.png",
    projectType: "Group Project",
    skillTags: [
      "Data Integration",
      "Data Cleaning",
      "Statistical Modelling",
      "Multiple Linear Regression",
      "Model Validation",
      "Data Analytics",
    ],
    buttons: [
      {
        label: "View Project Proposal",
        link: "https://drive.google.com/file/d/1wE5_LvnJndQiAP1ozMfzbc5nVJc39hCt/view?usp=sharing",
        type: "primary",
        isExternal: true,
      },
      {
        label: "View Analytical Report",
        link: "https://drive.google.com/file/d/1F3ZiT11wF925fwBMFq3pREu-8VVWzQEH/view?usp=sharing",
        type: "secondary",
        isExternal: true,
      },
    ],
  },
];
