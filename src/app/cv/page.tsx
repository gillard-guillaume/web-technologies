import { EducationEntry } from "@/src/components/cv-entry/education-entry";
import { ExperienceEntry } from "@/src/components/cv-entry/experience-entry";
import { ProjectEntry } from "@/src/components/cv-entry/project-entry";

export default function CV() {
  const experiences = [
    {
      title: "Programming Teacher",
      company: "ILPlatform",
      startDate: new Date("2022-06"),
      endDate: new Date("2022-06"),
      description: "Teaching programming to children",
    },
  ];

  const educations = [
    {
      title: "Bachelor of Electrical and Electronics Engineering",
      institution: "ECAM Brussels Engineering School",
      degree: "Bachelor",
      fieldOfStudy: "Electrical Engineering",
      startDate: new Date("2026-09-01"),
    },
    {
      title: "Bachelor of Electrical and Electronics Engineering",
      institution: "UCLouvain - Louvain School of Engineering",
      degree: "Bachelor",
      fieldOfStudy: "Electrical Engineering",
      grade: "Incomplete",
      startDate: new Date("2022-09"),
      endDate: new Date("2026-06"),
    },
  ];

  const projects = [
    {
      title: "FMCW Radar",
      organization: "EPL - Louvain School of Engineering",
      date: new Date("2026"),
      description: "Assembly and Optimisation of a FMCW Radar",
    },
    {
      title: "Oxono AI Agent",
      organization: "EPL - Louvain School of Engineering",
      date: new Date("2026"),
      description: "",
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-12 text-center text-4xl font-bold text-[#F0E5D8]">
        Guillaume Gillard&apos;s CV
      </h1>
      <section className="mb-12">
        <h2 className="mb-6 border-b border-[#A2C2D4]/40 pb-3 text-2xl font-bold text-[#F0E5D8]">
          Experiences
        </h2>

        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <ExperienceEntry key={index} {...experience} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 border-b border-[#A2C2D4]/40 pb-3 text-2xl font-bold text-[#F0E5D8]">
          Education
        </h2>

        <div className="space-y-6">
          {educations.map((education, index) => (
            <EducationEntry key={index} {...education} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 border-b border-[#A2C2D4]/40 pb-3 text-2xl font-bold text-[#F0E5D8]">
          Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <ProjectEntry key={index} {...project} />
          ))}
        </div>
      </section>
    </main>
  );
}
