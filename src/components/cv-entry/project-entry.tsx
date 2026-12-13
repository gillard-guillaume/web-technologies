type ProjectEntryProps = {
  title: string;
  organization: string;
  date: Date;
  description: string;
};

export default function ProjectEntry(props: ProjectEntryProps) {
  return (
    <article className="rounded-xl border border-[#A2C2D4]/40 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="text-xl font-bold text-[#F0E5D8]">{props.title}</h3>

      <p className="mt-2 font-semibold text-[#F0E5D8]">{props.organization}</p>

      <p className="mt-2 text-sm font-medium text-[#A2C2D4]">
        {props.date.toLocaleDateString("en-GB")}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#A2C2D4]">
        {props.description}
      </p>
    </article>
  );
}
