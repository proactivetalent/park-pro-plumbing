import { mainNavLinks } from "@/data/mainNavLinks";

type NavLinksProps = {
  onDark?: boolean;
};

export default function NavLinks({ onDark }: NavLinksProps) {
  return (
    <div
      className={`mx-auto flex items-center gap-12 text-[18px] font-medium ${
        onDark ? "text-white/95" : "text-[#23263b]"
      }`}
    >
      {mainNavLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={`transition ${onDark ? "hover:text-white" : "hover:text-[#0f2a72]"}`}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
