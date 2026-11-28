import { Globe, Link2 } from "reicon-react";
import type { Metadata } from "next";

import socialsData from "@/data/socials.json";
import type { SocialLink, Socials } from "@/types";
import { BrandIcon } from "@/components/BrandIcon";

const socials = socialsData as Socials;

export const metadata: Metadata = {
  title: "Social",
  description: "Link sosial lain.",
};

function SocialItem({ item }: { item: SocialLink }) {
  const hasBrand = Boolean(item.brand);

  return (
    <li>
      <a
        className="glass card social-item"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="social-item__icon">
          {hasBrand ? (
            <BrandIcon name={item.brand} size={24} />
          ) : (
            <Globe size={24} aria-hidden="true" />
          )}
        </span>

        <span className="social-item__body">
          <span className="social-item__label">{item.label}</span>
          {item.handle ? (
            <span className="social-item__handle">{item.handle}</span>
          ) : null}
          {item.note ? (
            <span className="social-item__note">{item.note}</span>
          ) : null}
        </span>

        <span className="social-item__chevron" aria-hidden="true">
          <Link2 size={18} />
        </span>
      </a>
    </li>
  );
}

/** Link sosial lain di page terpisah; sosial utama (GitHub) ada di page utama. */
export default function SocialPage() {
  return (
    <main className="page">
      <section className="section" aria-labelledby="social-title">
        <div className="section__head">
          <h1 id="social-title" className="section__title">
            <Link2 size={20} aria-hidden="true" />
            <span>Link sosial lain</span>
          </h1>
        </div>

        <ul className="social-list">
          {socials.others.map((item) => (
            <SocialItem key={item.url} item={item} />
          ))}
        </ul>
      </section>
    </main>
  );
}
