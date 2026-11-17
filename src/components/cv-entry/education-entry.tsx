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

export function EducationEntry(props: EducationEntryProps) {
  return (
    <article>
      <h3>{props.title}</h3>
      <p>
        {props.startDate.toLocaleDateString("en-GB")},{" "}
        {props.endDate ? props.endDate.toLocaleDateString("en-GB") : "Present"}
      </p>
      <p>
        {props.institution}, {props.degree}, {props.fieldOfStudy}
      </p>
      <p>Grade : {props.grade}</p>
      <p>{props.description}</p>
    </article>
  );
}
