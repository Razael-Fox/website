# website

Profile portofolio **razael.exe** dibuat dengan **Next.js 16 (App Router) + TypeScript + pnpm**,
tema **iPhone liquid glass**, icon library **[reicon](https://reicon.dev)** (`reicon-react` + `reicon-brands`).

Repo GitHub: `Razael-Fox/website`.

## Fitur

- **Profile** di page utama (nama, handle, bio, avatar, org, website).
- **Sosial utama (GitHub)** di page utama.
- **Link sosial lain** di page terpisah `/social`.
- **Navigation bar bottom floating** ala Instagram iPhone (kaca blur, safe-area iPhone, active state).
- **Card group proyek** berisi repo GitHub/GitLab/Codeberg. Sumber data **file JSON** `data/projects.json`.
  Tiap card: **Title**, **Url** (tombol **Visit**), **Description**, **Tags**.
- **Liquid glass** styling (backdrop-filter blur, border kaca, inner highlight, safe-area insets),
  font sistem iOS, dukungan light/dark & `prefers-reduced-motion`.

## Routes

- `/` — Beranda: profil + GitHub utama + daftar proyek.
- `/social` — Link sosial lain.

## Data

- `data/profile.json` — data profil.
- `data/socials.json` — `{ main, others }`. `main` = sosial utama (GitHub). `others` = link sosial lain
  di `/social`. Field `brand` = nama ikon brand **reicon-brands** (mis. `Github`, `Instagram`, `Gitlab`, `Codeberg`).
- `data/projects.json` — array proyek:

```json
[
  {
    "title": "Judul",
    "url": "https://github.com/owner/repo",
    "description": "Deskripsi singkat",
    "tags": ["TypeScript", "Bot"],
    "platform": "github"
  }
]
```

`platform`: `github` | `gitlab` | `codeberg`. Tambah repo GitLab/Codeberg (atau repo privat) manual
dengan menambah entri di `data/projects.json`. Saat ini berisi repo publik yang tersedia.

## Icons

[Reicon](https://reicon.dev) — icon library:

- `reicon-react` — komponen React ikon (`Home`, `User`, `Link2`, `ArrowRight`, ...; `weight="Filled"|"Outline"`).
- `reicon-brands` — ikon brand/logo (`Github`, `Gitlab`, `Codeberg`, `Instagram`, ...; vanilla JS + `toSvg()`,
  dibungkus komponen `components/BrandIcon.tsx` untuk React Server Components).

## Development (Termux)

Butuh **Node.js >= 20.9.0** + **pnpm**. Di Termux:

```bash
pkg install nodejs      # pasang Node jika belum
corepack enable pnpm    # pasang pnpm jika belum
pnpm install
pnpm dev                # http://localhost:3000 (webpack; Termux/Android tidak mendukung Turbopack native)
pnpm lint               # ESLint
```

> **Jangan build di device Termux** (ringan/lemah). `next build` di Termux gagal karena
> **Turbopack memerlukan native bindings** yang tidak ada di Android (`android/arm64`).
> Biarkan **Vercel** yang melakukan build produksi.

```bash
pnpm build              # `next build` — dijalankan otomatis oleh Vercel
pnpm start              # jalankan hasil build (di server/Vercel)
```

### Deploy ke Vercel

Project **mendukung Vercel** secara penuh (Next.js 16, App Router, output standar):

1. Push repo ini ke GitHub/GitLab/Bitbucket.
2. Import di [vercel.com/new](https://vercel.com/new). Vercel otomatis mendeteksi **Next.js**.
3. Package manager **pnpm** otomatis terdeteksi (`packageManager` + `pnpm-lock.yaml`).
4. **Build command** `pnpm build`, **install** `pnpm install --frozen-lockfile` (sudah di-set di `vercel.json`).
5. `engines.node` = `>=20.19.0` (Next.js 16 butuh >=20.9.0, pnpm 12 butuh >=20.19.0); pilih Node 20/22/24 di Vercel.
6. Konten sepenuhnya statis (data dari JSON); tidak perlu env/secret.


## Struktur

```
app/
  layout.tsx        # root layout + metadata + BottomNav + latar liquid glass
  globals.css       # tema iPhone liquid glass
  page.tsx          # Beranda (/)
  social/page.tsx   # Link sosial lain (/social)
components/
  BottomNav.tsx     # floating bottom nav (client)
  BrandIcon.tsx     # wrapper reicon-brands (RSC-safe)
  ProjectCard.tsx
  ProjectGrid.tsx
data/
  profile.json
  socials.json
  projects.json     # sumber card group proyek
types/index.ts
```
