import { Code, Globe, ArrowRight } from "reicon-react";
import type { Metadata } from "next";

import profileData from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import socialsData from "@/data/socials.json";
import type { Profile, Project, Socials } from "@/types";
import { ProjectGrid } from "@/components/ProjectGrid";
import { BrandIcon } from "@/components/BrandIcon";

const profile = profileData as Profile;
const projects = projectsData as Project[];
const socials = socialsData as Socials;

export const metadata: Metadata = {
  title: "Beranda",
  description: profile.bio,
};

export default function HomePage() {
  const mainSocial = socials.main;

  return (
    <main className="page">
      {/* Profil */}
      <section className="glass card profile" aria-labelledby="profile-name">
        <div className="profile__top">
          <span className="avatar-ring">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="avatar"
              src={profile.avatar}
              alt={`Foto profil ${profile.name}`}
              width={96}
              height={96}
              loading="eager"
            />
          </span>

          <div className="profile__meta">
            <h1 id="profile-name" className="profile__name">
              {profile.name}
            </h1>
            <p className="profile__handle">{profile.handle}</p>

            <div className="profile__badges">
              <a
                className="pill"
                href={profile.organizationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BrandIcon name="Github" size={14} />
                <span>{profile.organization}</span>
              </a>
              <a
                className="pill"
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe size={14} aria-hidden="true" />
                <span>Website</span>
              </a>
            </div>
          </div>
        </div>

        <p className="profile__bio">{profile.bio}</p>

        {/* Sosial utama: GitHub di page utama */}
        <a
          className="button button--primary profile__main-social"
          href={mainSocial.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BrandIcon name={mainSocial.brand ?? "Github"} size={20} />
          <span>{mainSocial.label}</span>
          {mainSocial.handle ? (
            <span className="button__hint">{mainSocial.handle}</span>
          ) : null}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>

      {/* Card group proyek dari file JSON */}
      <section className="section" aria-labelledby="projects-title">
        <div className="section__head">
          <h2 id="projects-title" className="section__title">
            <Code size={20} aria-hidden="true" />
            <span>Projects</span>
          </h2>
          <span className="section__count">{projects.length}</span>
        </div>
        <ProjectGrid projects={projects} />
      </section>
    </main>
  );
}
