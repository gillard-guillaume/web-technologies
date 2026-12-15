type EducationEntryProps = {
  title: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: Date;
  endDate?: Date;
  grade?: string;
  description?: string;
};

export default function EducationEntry(props: EducationEntryProps) {
  return (
    <article className="bordered-box hover-shadow p-6">
      <h3 className="content-title">{props.title}</h3>
      <p className="content-date">
        {props.startDate.toLocaleDateString("en-GB")},{" "}
        {props.endDate ? props.endDate.toLocaleDateString("en-GB") : "Present"}
      </p>
      <p className="mt-3 font-semibold text-[#F0E5D8]">{props.institution}</p>

      <p className="mt-1 text-sm text-[#A2C2D4]">
        {props.degree} · {props.fieldOfStudy}
      </p>
      {props.grade && (
        <p className="mt-3 text-sm text-[#A2C2D4]">Grade : {props.grade}</p>
      )}
      {props.description && (
        <p className="mt-3 text-sm leading-relaxed text-[#F0E5D8]">
          {props.description}
        </p>
      )}
    </article>
  );
}
