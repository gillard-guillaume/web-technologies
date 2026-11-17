import { EducationEntry } from "@/src/components/cv-entry/education-entry";
import { ExperienceEntry } from "@/src/components/cv-entry/experience-entry";
import { ProjectEntry } from "@/src/components/cv-entry/project-entry";

export default function CV() {
  return (
    <main>
      <h1>Welcome To My CV !</h1>
      <h2>Experiences</h2>
      <ExperienceEntry
        title="Programming Teacher"
        company="ILPlatform"
        startDate={new Date("2022-06")}
        endDate={new Date("2022-06")}
        description="Teaching programming to children"
      />
      <h2>Education</h2>
      <EducationEntry
        title="Bachelor of Electrical and Electronics Engineering"
        institution="ECAM Brussels Engineering School"
        degree="Bachelor"
        fieldOfStudy="Electrical Engineering"
        startDate={new Date("2026-09-01")}
      />
      <EducationEntry
        title="Bachelor of Electrical and Electronics Engineering"
        institution="UCLouvain - Louvain School of Engineering"
        degree="Bachelor"
        fieldOfStudy="Electrical Engineering"
        grade="Incomplete"
        startDate={new Date("2022-09")}
        endDate={new Date("2026-06")}
      />
      <h2>Projects</h2>
      <ProjectEntry
        title="FMCW Radar"
        organization="EPL - Louvain School of Engineering"
        date={new Date("2026")}
        description="Assembly and Optimisation of a FMCW Radar"
      />
      <ProjectEntry
        title="Oxono AI Agent"
        organization="EPL - Louvain School of Engineering"
        date={new Date("2026")}
        description=""
      />
    </main>
  );
}
