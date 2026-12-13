type ExperienceEntryProps = {
  title: string;
  company: string;
  startDate: Date;
  endDate?: Date;
  description: string;
};

export default function ExperienceEntry(props: ExperienceEntryProps) {
  return (
    <article className="rounded-xl border border-[#A2C2D4]/40 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="text-xl font-bold text-[#F0E5D8]">{props.title}</h3>

      <p className="mt-2 font-semibold text-[#F0E5D8]">{props.company}</p>

      <p className="mt-2 text-sm font-medium text-[#A2C2D4]">
        {props.startDate.toLocaleDateString("en-GB")} –{" "}
        {props.endDate ? props.endDate.toLocaleDateString("en-GB") : "Present"}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#A2C2D4]">
        {props.description}
      </p>
    </article>
  );
}
