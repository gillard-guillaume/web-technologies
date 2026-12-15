type ExperienceEntryProps = {
  title: string;
  company: string;
  startDate: Date;
  endDate?: Date;
  description: string;
};

export default function ExperienceEntry(props: ExperienceEntryProps) {
  return (
    <article className="bordered-box hover-shadow p-6">
      <h3 className="content-title">{props.title}</h3>

      <p className="mt-2 font-semibold text-[#F0E5D8]">{props.company}</p>

      <p className="content-date">
        {props.startDate.toLocaleDateString("en-GB")} –{" "}
        {props.endDate ? props.endDate.toLocaleDateString("en-GB") : "Present"}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#A2C2D4]">
        {props.description}
      </p>
    </article>
  );
}
