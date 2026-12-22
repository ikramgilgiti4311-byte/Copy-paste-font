import Link from "next/link";
import { Logo } from "./logo";
import { CookieSettingsButton } from "./cookie-settings-button";
import { fontNav, legalNav, platformNav, siteConfig, trustNav } from "@/lib/site-config";
import type { NavLink } from "@/types";

export function Footer() {
  return (
    <footer className="mt-16 bg-night text-white/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <Logo size="sm" tone="light" />
          <p className="mt-3 text-sm leading-relaxed">
            Free copy and paste fonts made from Unicode characters. Your text is converted in your browser and never sent
            to our server.
          </p>
          {/* Directory listing badge. Plain <img> because it's an external SVG the directory serves itself. */}
          <a href="https://sellwithboost.com" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://sellwithboost.com/badge/listing.svg"
              alt="Listed on Sell With boost"
              loading="lazy"
              style={{ height: 40, width: "auto" }}
            />
          </a>
        </div>
        <FooterGroup title="Font styles" links={fontNav} />
        <FooterGroup title="Platforms" links={[...platformNav, { href: "/", label: "All font styles" }]} />
        <div>
          <FooterGroup title="Site" links={[...trustNav, ...legalNav]} />
          <CookieSettingsButton className="mt-2 text-left text-sm text-white/75 underline-offset-4 hover:text-white hover:underline" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs leading-relaxed text-white/65 sm:px-6">
          © {new Date().getFullYear()} {siteConfig.name}. Not affiliated with Instagram, TikTok, Discord or any other
          platform mentioned on this site. Styled text is made of Unicode characters and may not display on every
          device.
        </p>
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-sm text-white/75 underline-offset-4 hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
