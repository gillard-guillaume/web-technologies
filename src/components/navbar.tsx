import Link from "next/link";

export default function NavBar() {
  return (
    <>
      <nav className="bg-green-950">
        <ul className="flex space-x-4">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/cv"}>CV</Link>
          </li>
          <li>
            <Link href={"/todo"}>Todo</Link>{" "}
          </li>
        </ul>
      </nav>
    </>
  );
}
