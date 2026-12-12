import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "CV", href: "/cv" },
  { name: "Todo", href: "/todo" },
  { name: "Blog", href: "/blog" },
];

export default function NavBar() {
  return (
    <nav className="bg-[#001F3F] text-[#F0E5D8] shadow-md">
      <div className="mx-auto flex items-center gap-12 px-6 py-5">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          My<span className="text-[#A2C2D4]">Portfolio</span>
        </Link>

        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:text-[#A2C2D4]"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
