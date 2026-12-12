import Link from "next/link";

const footerLinks = [
  { name: "ECAM", href: "https://www.ecam.be/" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/gillard-guillaume/",
  },
  {
    name: "Github",
    href: "https://github.com/gillard-guillaume/",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#001F3F] text-[#F0E5D8]">
      <div className="mx-auto px-6 py-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Footer links */}
          <ul className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors duration-200 hover:text-[#A2C2D4]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>{" "}
          {/* Copyright */}
          <p className="text-sm text-[#A2C2D4]">
            © 2026 MyPortfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
