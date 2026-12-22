import { Instagram, Linkedin } from "lucide-react";

const XIcon = ({ size = 18, className }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/d_c_agro/", Icon: Instagram },
  { label: "X (Twitter)", href: "https://x.com/d_c_agro", Icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/d-c-agro/", Icon: Linkedin },
];

const SocialLinks = ({ variant = "default" }: { variant?: "default" | "footer" }) => {
  const linkClass =
    variant === "footer"
      ? "w-10 h-10 rounded-md bg-background/10 flex items-center justify-center text-background/70 hover:text-secondary hover:bg-background/20 transition-colors"
      : "w-10 h-10 rounded-md gradient-primary flex items-center justify-center shrink-0 text-primary-foreground hover:opacity-90 transition-opacity";

  return (
    <div className="flex items-center gap-3">
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} — D&C Agro`}
          title={label}
          className={linkClass}
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
