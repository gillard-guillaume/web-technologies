import { type ReactNode } from "react";

type CVEntryProps = {
  title: string;
  employeer: string;
  date: string;
  children?: ReactNode;
};

export default function CVEntry(props: CVEntryProps) {
  return (
    <div>
      <h3>
        {props.title}, {props.employeer}, {props.date}
      </h3>
      <h3>{props.children}</h3>
    </div>
  );
}
