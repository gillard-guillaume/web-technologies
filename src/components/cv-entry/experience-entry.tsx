type ExperienceEntryProps = {
  title: string;
  company: string;
  startDate: Date;
  endDate?: Date;
  description: string;
};

export function ExperienceEntry(props: ExperienceEntryProps) {
  return (
    <article>
      <h3>{props.title}</h3>
      <p>
        {props.startDate.toLocaleDateString("en-GB")},{" "}
        {props.endDate ? props.endDate.toLocaleDateString("en-GB") : "Present"}
      </p>

      <p>{props.description}</p>
    </article>
  );
}
