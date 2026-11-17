type ProjectEntryProps = {
  title: string;
  organization: string;
  date: Date;
  description: string;
};

export function ProjectEntry(props: ProjectEntryProps) {
  return (
    <article>
      <h3>{props.title}</h3>
      <p>{props.date.toLocaleDateString("en-GB")}</p>
      <p>{props.organization}</p>
      <p>{props.description}</p>
    </article>
  );
}
