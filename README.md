# APEX WEB

A premium, honest website for a new web design and development studio. The owner approved TanStack Start instead of the original vanilla HTML source format.

## Development

Install with `bun install`, preview with `bun run dev`, and run tests with `bun run test --maxWorkers=2`. The website has four page routes: `/`, `/catalogue`, `/templates`, `/reviews`. About is a shared accessible modal reached through `#about` on every page. Contact and services are Home sections, not extra pages. Unmatched URLs show a branded 404.

## Editable business information

All business details live in `src/lib/config.ts`. Replace only verified email, country-code WhatsApp number (digits only), public URL and optional social links. The bracketed contact values are intentionally visible; buttons cannot open invalid destinations. No fabricated contact details, testimonials, credentials or statistics are used. Social links are not displayed until real ones are supplied. Confirm offered services before publishing; the included categories are proposed from the brief, not claims of past work. No prices or guaranteed response time are published.

## Projects, templates and reviews

Edit `src/lib/data.ts`. Add a project object with a unique id, title, category, status, summary, description, goal, features, technologies and preview theme. Keep non-client projects labelled Concept or Demo. Add a real liveUrl only for a real working demo. The current previews are original CSS-rendered design illustrations, not screenshots of actual client sites. Template objects describe customisable concept foundations, not completed client work. Their listed pages indicate proposed structure, not separate published demos. Replace concept illustrations with actual authorised project screenshots when available; use optimised WebP assets with explicit dimensions, responsive image sizes, and lazy loading below the first screen. Never invent a testimonial. Add genuine, permission-approved review objects only; a photo is displayed only when photoAuthorized is true. Rating is optional. Review schema is documented next to the empty array.

## Enquiries and privacy

The form validates and prepares a message. It stores nothing and sends nothing itself. Visitors review their draft and explicitly open WhatsApp or their email application, where they must send it. Contacts remain disabled until configured. Copy message is an alternative. No database, analytics, API key or paid service is required. A honeypot discourages basic automated form use; it is not a security guarantee. WhatsApp is an external destination and email uses the visitor’s own mail application. Any future Formspree, Web3Forms or Getform integration is an optional change that requires owner approval, a real configured destination and end-to-end delivery verification; it is deliberately not enabled.

## Design and accessibility

`src/styles.css` contains semantic colour tokens, typography, spacing, layout and responsive styles. Cormorant Garamond and Inter are served by Google Fonts, an external font service, with system fallbacks and display=swap. Icons use Lucide. Shared navigation and footer are in `src/components/apex/layout.tsx`. Radix dialogs provide keyboard focus trapping, Escape, backdrop closing and scroll locking. Reduced-motion preference is respected. There are no autoplaying media, fake avatars, stock client photographs or looping neon effects. The CSS concept previews use their own illustrative colours within the warm espresso, champagne and bronze direction of the surrounding site.

The homepage uses an original AI-generated studio mood illustration, explicitly labelled as not the actual office. It is optimised to WebP and served through Lovable Assets. The supplied reference image itself is not embedded. A visitor can open the creative portfolio concept from the homepage; all concept labels and existing enquiry behaviour remain intact.

## Metadata and deployment

Each page sets its own title, description, canonical and Open Graph information. Canonicals remain relative until the final public address is known. JSON-LD includes only studio name and description, never ratings or unverified contacts. Share images are left to hosting-generated preview screenshots. robots.txt allows crawling. A domain-specific sitemap is intentionally not generated until the real public address is supplied; it must list only the four public pages and not modal hashes. `#about` is a deep-link modal, not a separate crawlable page. About introduction is also represented in the homepage process and brand content.

Publish using Lovable’s publishing action. This approved TanStack Start project is not a file:// or GitHub Pages vanilla-static distribution; those deployment requirements differ from the original brief. Do not copy this source tree onto GitHub Pages as static HTML. Server hosting is handled by the project. No Lighthouse score is guaranteed without an actual production audit.

## Remaining owner details

Email, WhatsApp number, final public domain and optional real social links. Confirm services and supply real projects/reviews when they exist. Delivery checks and sitemap await real contact details and a public URL.
