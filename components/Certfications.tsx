import React from "react";
import { StickyScroll } from "./ui/sticky-roll-reveal";

const content = [
  {
    title: "Business Analysis A to Z MasterClass | Issued 2026",
    description:
      "This intensive masterclass provided a deep dive into the end-to-end Business Analysis process within the Software Development Life Cycle (SDLC). I mastered techniques for requirement elicitation, stakeholder management, and documenting functional specifications. It bridged the gap between theoretical knowledge and practical application. This course honed my ability to act as a translator between business users and technical teams, ensuring that solutions are perfectly aligned with actual business needs and strategic goals.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Collaborative Editing
      </div>
    ),
  },
  {
    title:
      "Modeling Skills & Techniques (by Jeremy Aschenbrenner) | Issued 2025",
    description:
      "I focused on the visual language of business analysis, mastering standard modeling techniques like BPMN and UML. I learned to create clear process maps, flowcharts, and use case diagrams that simplify complex systems. This skill is essential for optimizing operational workflows and identifying bottlenecks. It allows me to communicate intricate logic to developers and stakeholders visually, reducing ambiguity and ensuring everyone shares a unified understanding of the proposed solution.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="/linear.webp"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
      </div>
    ),
  },
  {
    title: "IBM Business Analyst Professional Certificate | Issued 2025",
    description:
      "A professional-grade program that integrated business acumen with technical analysis. I explored process improvement methodologies and data analysis using Python and Excel. This certification solidified my expertise in creating detailed business cases, conducting root cause analysis, and managing requirements. It demonstrates my readiness to tackle enterprise-level challenges, balancing operational requirements with data-driven insights to recommend changes that drive organizational efficiency and measurable growth.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        Version control
      </div>
    ),
  },
  {
    title: "Google Business Intelligence Certificate | Issued 2026",
    description:
      "Concentrating on the specific role of BI professionals, I learned to design ETL pipelines and create high-impact dashboards that answer specific business questions. The curriculum emphasized the importance of stakeholder influence and data storytelling. It equips me to not just report numbers, but to craft narratives that influence strategy. I am prepared to monitor performance metrics that matter most to executive leadership, ensuring data directly supports organizational objectives.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Running out of content
      </div>
    ),
  },
  {
    title: "Google Cybersecurity Certificate | Issued 2025",
    description:
      "I developed a critical understanding of information security, risk management, and data privacy compliance. I learned to identify vulnerabilities and implement best practices to protect sensitive organizational assets. For a data professional, this knowledge is vital. It ensures that while I analyze and share business intelligence, I prioritize data integrity and confidentiality, adhering to governance standards. It demonstrates my commitment to building secure data pipelines and protecting stakeholder trust in an era of data breaches.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="/linear.webp"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="linear board demo"
        />
      </div>
    ),
  },
  {
    title: "Google Agile Essentials | Issued 2025",
    description:
      "I acquired a strong command of Agile project management methodologies, specifically focusing on Scrum and adaptive planning. I learned how to manage dynamic projects, facilitate sprints, and foster collaboration between cross-functional teams. This certification emphasizes the value of iterative delivery and continuous improvement. It equips me with the mindset to handle changing business requirements efficiently, ensuring that data and analysis projects deliver value incrementally and remain aligned with evolving stakeholder needs.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <a
          href="https://coursera.org/share/4aadb0fd95c37746d207e30638dd3b98"
          className="cursor-pointer"
        >
          <img
            src="https://images.credly.com/size/680x680/images/ad50135d-61f4-4b63-a73e-98ce36b4f5c3/blob"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="linear board demo"
          />
        </a>
      </div>
    ),
  },
  {
    title: "Google Digital Marketing & E-commerce Specialization | Issued 2025",
    description:
      "This certification provided me with a holistic view of the digital business landscape, essential for analyzing customer behavior. I mastered the mechanics of marketing funnels, customer journey mapping, and e-commerce strategies. By understanding how traffic is acquired and converted, I can better interpret sales data and providing actionable insights. This knowledge allows me to align data analysis directly with revenue goals, optimizing marketing ROI and enhancing customer retention strategies for e-commerce platforms.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <a
          href="https://coursera.org/share/63aebe8356f408316d00d7cf4dd29f55"
          className="cursor-pointer"
        >
          <img
            src="https://images.credly.com/images/ba4a1bdc-91b3-4f5e-9f99-4e70afd42bfe/image.png"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="linear board demo"
          />
        </a>
      </div>
    ),
  },
  {
    title: "Google Data Analytics Specialization | Issued 2024",
    description:
      "This rigorous program established my technical foundation in the complete data analysis life cycle: Ask, Prepare, Process, Analyze, Share, and Act. I mastered essential tools like SQL for querying databases, R for statistical computing, and Tableau for visualization. It honed my ability to clean complex datasets and derive objective insights. This training ensures I approach every business problem with a structured, data-first mindset, enabling me to drive evidence-based decision-making.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <a
          href="https://coursera.org/share/2126b5531f98c22460f032a2e31138a6"
          className="cursor-pointer"
        >
          <img
            src="https://images.credly.com/images/88c25fa4-9007-42cc-b9c5-16441a878507/GCC_badge_DA_1000x1000.png"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="linear board demo"
          />
        </a>
      </div>
    ),
  },
  {
    title: "Microsoft Power BI Data Analyst Specialization | Issued 2024",
    description:
      "I specialized in transforming raw data into meaningful, interactive stories using Microsoft Power BI. This course covered advanced data modeling, DAX calculations, and the design of user-centric dashboards that facilitate self-service analytics. It validated my ability to connect to various data sources, perform sophisticated transformations, and implement security rules. This certification proves my capability to deliver professional-grade business intelligence solutions that enable stakeholders to monitor KPIs and identify trends in real-time.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <a href="https://www.coursera.org/account/accomplishments/specialization/UNZ8KAVY7V2U">
          <img
            src="https://frontend.ciat.edu/assets/images/certifications/microsof-power-bi-certification.webp"
            width={300}
            height={300}
            className="h-full w-full object-cover"
            alt="linear board demo"
          />
        </a>
      </div>
    ),
  },
];

const Certfications = () => {
  return (
    <div className="relative flex w-full items-center justify-center py-20">
      <div className="w-full md:max-w-2xl xl:max-w-7xl flex flex-col items-center justify-center">
        <h1
          className="text-center font-bold text-3xl leading-snug tracking-wide mb-10"
          id="certs"
        >
          Professional {""}
          <span className="text-purple-400"> CREDENTIALS</span>
        </h1>

        <div className="w-full">
          <StickyScroll content={content} />
        </div>
      </div>
    </div>
  );
};

export default Certfications;
