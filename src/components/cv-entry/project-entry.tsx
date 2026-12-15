type ProjectEntryProps = {
  title: string;
  organization: string;
  date: Date;
  description: string;
};

export default function ProjectEntry(props: ProjectEntryProps) {
  return (
    <article className="bordered-box hover-shadow p-6">
      <h3 className="content-title">{props.title}</h3>

      <p className="mt-2 font-semibold text-[#F0E5D8]">{props.organization}</p>

      <p className="content-date">{props.date.toLocaleDateString("en-GB")}</p>

      <p className="mt-3 text-sm leading-relaxed text-[#A2C2D4]">
        {props.description}
      </p>
    </article>
  );
}
