import { ReactNode } from "react";
import Link from "next/link";

export default function Footer(props: {}) {
  return (
    <footer className="bg-green-950 p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href={"https://www.ecam.be/"}>ECAM</Link>
        </li>
        <li>
          <Link href={"https://www.linkedin.com/in/gillard-guillaume/"}>
            Linkedin
          </Link>
        </li>
      </ul>
    </footer>
  );
}
