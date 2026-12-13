import { connection } from "next/server";
import Link from "next/link";

import { getCurrentUser, logout } from "@/src/lib/auth";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "CV", href: "/cv" },
  { name: "Todo", href: "/todo" },
  { name: "Blog", href: "/blog" },
];

export default async function NavBar() {
  await connection();

  let user = null;

  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("Failed to get current user:", error);
  }

  return (
    <nav className="bg-[#001F3F] text-[#F0E5D8] shadow-md">
      <div className="mx-auto flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-12">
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

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm font-medium text-[#A2C2D4]">
                {user.username}
              </span>

              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-lg border border-[#A2C2D4]/40 px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#003B5C]"
                >
                  Logout
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/auth"
              className="rounded-lg bg-[#005B5C] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#003B5C]"
            >
              Login / Sign Up
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
