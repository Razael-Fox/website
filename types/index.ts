/** Platform hosting a repository. */
export type RepoPlatform = "github" | "gitlab" | "codeberg" | (string & {});

/** A project card sourced from data/projects.json. */
export interface Project {
  /** Judul proyek. */
  title: string;
  /** URL repositori; dipakai untuk tombol Visit. */
  url: string;
  /** Deskripsi singkat. */
  description: string;
  /** Tag / topik proyek. */
  tags: string[];
  /** Platform hosting: github | gitlab | codeberg. */
  platform?: RepoPlatform;
}

/** A social link. */
export interface SocialLink {
  label: string;
  url: string;
  handle?: string | null;
  /** Nama ikon brand dari reicon-brands (mis. Github, Instagram). */
  brand?: string | null;
  note?: string;
}

export interface Socials {
  main: SocialLink;
  others: SocialLink[];
}

export interface Profile {
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  website: string;
  organization: string;
  organizationUrl: string;
  github: string;
  githubHandle: string;
}
