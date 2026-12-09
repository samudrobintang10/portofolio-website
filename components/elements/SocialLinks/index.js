import Image from "next/image";
import BintangEmail from "/public/images/bintang_email.svg";
import BintangWhatsapp from "/public/images/bintang_whatsapp.svg";
import BintangInstagram from "/public/images/bintang_instagram.svg";
import BintangLinkedin from "/public/images/bintang_linkedin.svg";
import { profile } from "../../../data/content";

const links = [
  { label: "WhatsApp", href: profile.whatsapp, icon: BintangWhatsapp },
  { label: "Instagram", href: profile.instagram, icon: BintangInstagram },
  { label: "LinkedIn", href: profile.linkedin, icon: BintangLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: BintangEmail },
];

export default function SocialLinks() {
  return (
    <div className="social-media flex gap-x-4">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="flex items-center transition-transform duration-200 hover:-translate-y-0.5"
        >
          <Image src={link.icon} alt={link.label} />
        </a>
      ))}
    </div>
  );
}
