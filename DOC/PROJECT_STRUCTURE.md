# Portfolio structure and editing guide

The app uses hash routes, so direct links and refresh work on static hosting:

- `#/home` (also the default): navigation, animated image section, six project previews,
  a portfolio link, and Contact at the bottom.
- `#/portfolio`: the complete collection, with filters and pagination.
- `#/bfbbn-page` opens the Brainfuck study. The [data guide](../src/data/research/README.md) lists the source files for the charts and simulator tests.
- `#/about`: a short introduction about Yaphet.
- `#/contact`: the contact content on its own route.

## Component ownership

Component implementations and their individual CSS files live in matching feature
folders under `src/components/` and `src/styles/`. `src/styles/global.css` holds
shared base styles and page layout. New component stylesheets start with editable
CSS custom properties.

| Feature | Components | Styles | Responsibility |
| --- | --- | --- | --- |
| Layout | `src/components/layout/` | `src/styles/layout/` | Navigation, footer, back-to-top |
| Home | `src/components/home/` | `src/styles/home/` | Hero and six-project preview |
| Portfolio | `src/components/portfolio/` | `src/styles/portfolio/` | Cards, filters, pagination |
| Contact | `src/components/contact/` | `src/styles/contact/` | Contact content and social links |
| Research | `src/components/research/` | `src/styles/research/` | Study findings, dashboard, simulator and downloads |
| About | `src/components/about/` | `src/styles/about/` | About page |
| Unused | `src/components/unused/` | `src/styles/unused/` | Retained Education files; not rendered |

Content and configuration remain in `src/data/`; the scroll helper remains in
`src/utils/`. Place a new component and its stylesheet in the same-named feature
folders, without combining unrelated responsibilities.

- `Navbar` contains `NavBrand` and `NavLinks`.
- `Home` owns the two image links, entrance animation, pointer brightness effect, and
  the text overlays rendered by `HomeHeroText` (previously called `AboutCopy`).
- `About` is the separate introductory page.
- `FeaturedProjects` contains `ProjectsTitle` and `ProjectGrid`; it previews the first six data entries.
- `GoToPortfolio` is the centered link beneath the Home project grid.
- `Projects` composes the full portfolio with the same title/grid plus filtering and pagination.
- `ProjectGrid` renders `ProjectCard` entries.
- `ProjectCard` contains `ProjectImage`, a title/links row (`ProjectTitle` and
  `ProjectLinks`), `ProjectDescription`, and `ProjectTechStack`.
- `Contact` composes `ContactIntro`, `ContactDetails`, `SocialLinks`, and
  `ContactPortrait` on Home and the Contact route.
- `BackToTop` and `SiteFooter` render after the main content on every route.
  The footer is in normal flow, not sticky. The name and Home link scroll to
  the top when Home is already open.

## Add a project

1. Put the screenshot in `assets/images/` and import it at the top of `src/data/projects.js`.
2. Copy the complete Shopping Cart object. Change its unique `id`, title, description,
   categories, screenshot source/alt text, repository URL, live URL, and `techStack` array.
3. Place the object in the desired display order. The first six appear on the landing page;
   every entry is available on Portfolio. Category IDs match `projectFilters` in the same file.

Example tech stack: `techStack: ["React", "JavaScript", "CSS"]`.
Only list technologies actually used. Missing screenshots use a placeholder, missing URLs
hide their icons, and missing tech stacks render no badges.

## Adjust appearance

- Navigation: `Navbar.css`, `NavBrand.css`, and `NavLinks.css`.
- Hero height, image position, fit, timing, brightness: `Home.css`.
- Hero overlay wording: `Home.jsx`; typography, position, and growth: `HomeHeroText.css`.
- Preview spacing: `FeaturedProjects.css`; heading: `ProjectsTitle.css`; columns/gaps: `ProjectGrid.css`.
- Portfolio link position, size, colors, and typography: `GoToPortfolio.css`.
- About page layout and text: `About.css`.
- Contact layout: `Contact.css`; copy, details, and portrait each have a matching stylesheet.
- Back-to-top button: `BackToTop.css`; shared footer: `SiteFooter.css`.
- Card frame/hover: `ProjectCard.css`; each card child has its own named stylesheet.
- Tech badge colors, font, padding, gap, and wrapping: `ProjectTechStack.css`.
- Individual card: target `#project-shopping-cart` (or the corresponding project ID).
- Individual badge: target `.project-tech__tag[data-technology="React"]` within a card.

## Add a navigation link

Copy an entry in `src/data/navigation.js` and edit `id`, `label`, and `href`.
Existing routes and external URLs work immediately. For a new internal page, also add
its route and component to `src/App.jsx`.

## Source and hosting

GitHub (`jahphetB/homepage`) holds the source. Vercel is the intended host for
the Vite build (`npm run build`, output `dist`). Hosting setup and deployment are
separate from this folder reorganization. See `DOC/DEPLOYMENT.md` for the import
settings and production smoke checks.
