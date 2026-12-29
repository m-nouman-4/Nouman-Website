// Projects, case studies and blog posts.
// Projects are the list below. Case studies and posts are the Markdown files in src/content.
// Add an item or a file and its page is created for you.
// Pictures use the art name, or the slug if there is none: <slug>-card for lists, <slug>-wide for the top of the page, <slug>-tall for the home slider, <slug>-1, -2... for screens.
// Add live: 'https://...' to show a Visit Live Site button on the project page and its case study.

export const works = [
  { slug: 'genesis-landlord', art: 'genesis', card: 'Genesis Landlord', client: 'Property service platform', tag: 'SaaS Design', title: 'Genesis Landlord Service Platform', type: 'Multi-role Web App', colour: '#123d99', shots: [2, 3, 4],
    summary: 'A service platform for UK rented homes that connects tenants, landlords, agents, contractors and office staff.',
    objective: ['Give every role a clear portal of its own.', 'Keep one shared record of each home, repair and visit.'], features: ['Supervisor dashboard with portfolio health and rent collected', 'Tenant home with rent, visits and a to-do list', 'Six-step repair tracker', 'Guided repair form with emergency advice'], designed: ['User flows for each role', 'Tenant, landlord, supervisor and office portals', 'Sign-in and invitation screens'] },
  { slug: 'corliva', card: 'Corliva', client: 'Home care management', tag: 'SaaS Design', title: 'Corliva Home Care ERP', type: 'SaaS ERP', colour: '#105cbc', shots: [2, 3, 4],
    summary: 'An ERP for home care agencies that brings visits, caregivers, clients and compliance into one workspace.',
    objective: ['Show each person the work that needs them today.', 'Make gaps in visit cover impossible to miss.'], features: ['Priority work queue with clear owners', 'Visit page with care plan and full history', 'Users, roles and branches'], designed: ['Four-step agency setup', 'Portals for admin, care and HR roles', 'A shared component set'] },
  { slug: 'monivo', card: 'Monivo', client: 'Personal and business finance', tag: 'Web & Mobile App', title: 'Monivo Finance Platform', type: 'Fintech Web & Mobile App', colour: '#ea580c', shots: [2, 3],
    summary: 'A finance platform for balances, spending and approvals, designed for desktop and mobile.',
    objective: ['Serve individuals, owners, employees and admins with one system.', 'Keep several currencies easy to compare.'], features: ['Wallet cards for each currency', 'Company card with limit and freeze', 'Approval and risk queues'], designed: ['Desktop dashboard', 'Eight mobile screens', 'Desktop and mobile components'] },
  { slug: 'kasastay', card: 'KasaStay', client: 'Property booking marketplace', tag: 'Web & Mobile App', title: 'KasaStay Property Marketplace', type: 'Marketplace Web & Mobile App', colour: '#08bdb8', shots: [2, 3], live: 'https://www.kasastay.com/en',
    summary: 'A marketplace for guesthouses, hotels, rentals and commercial property in Cameroon.',
    objective: ['Help guests trust a place before they book.', 'Keep short stays, long stays and commercial property easy to tell apart.'], features: ['Search-first website in French', 'Verified listings with reviews and clear prices', 'Admin panel with platform analytics'], designed: ['Marketing website', 'Guest and property owner mobile screens', 'Admin dashboard'] },
  { slug: 'apttool', card: 'Apt-Tool', client: 'Process mapping platform', tag: 'SaaS Design', title: 'Apt-Tool Process Mapping Platform', type: 'SaaS Web App', colour: '#335e4b', shots: [2, 3, 4], live: 'https://www.apttool.org/',
    summary: 'A web app that maps an organization as a system, from the big picture down to each step in a process.',
    objective: ['Show how systems, subsystems and processes fit together.', 'Make every change to a process easy to see and undo.'], features: ['Process flow diagrams with value added and non-value added lanes', 'Version history with side by side comparison', 'FMEA risk tables linked to each process'], designed: ['Admin, editor and viewer dashboards', 'System maps, diagrams, audit log and exports', 'Subscription plans, settings and mobile screens'] },
  { slug: 'sevana', card: 'Sevana', client: 'Mental wellbeing platform', tag: 'Web Design', title: 'Sevana Mental Wellbeing Platform', type: 'Website & Web App', colour: '#6b9788', shots: [2, 3, 4],
    summary: 'A calm, private place for people living with serious mental illness, and the people who care for them, to see what is changing and share it with those who can help.',
    objective: ['Speak to individuals, care partners, family and professionals without overwhelming any of them.', 'Make privacy and control clear from the first screen.'], features: ['A tailored page for each audience', 'Daily check-ins and a timeline of life and health events', 'A crisis support bar with direct help'], designed: ['Responsive marketing website', 'Product areas for each role, plus admin', 'A shared component library'] },
  { slug: 'lifelaunch', card: 'LifeLaunch', client: 'Career, money and life skills', tag: 'SaaS Design', title: 'LifeLaunch AI Life Skills Dashboard', type: 'SaaS Web App', colour: '#f06a2a', shots: [2, 3],
    summary: 'An AI companion that helps people make steady progress in career, money, emotional wellness, life skills and relationships.',
    objective: ['Bring five areas of life into one friendly dashboard.', 'Turn big goals into small actions people can finish this week.'], features: ['Daily snapshot of mood, stress, energy and focus', 'Weekly roadmap with core actions and micro-goals', 'Check-ins, Ask AI and a resource library'], designed: ['Landing page', 'Sign-in and onboarding', 'Dashboard, weekly plan, check-in and settings screens'] },
  { slug: 'bizfred', card: 'BizFred', client: 'Freelancing platform', tag: 'SaaS Design', title: 'BizFred Freelancing Platform', type: 'SaaS Web App', colour: '#3bb67d', shots: [2, 3, 4],
    summary: 'A freelancing platform where people find jobs, agree offers and follow their earnings in one place.',
    objective: ['Bring jobs, messages and money into one workspace.', 'Show every fact a freelancer needs before applying.'], features: ['Dashboard with earnings, active projects and job status', 'Chat with fixed price or hourly offers', 'Service pages with three packages and reviews'], designed: ['Dashboard, job search and job details', 'Messages, offers and service creation', 'Profile, payments and settings'] },
  { slug: 'pelis', card: 'Pelis TV', client: 'Movie and TV streaming', tag: 'Mobile App', title: 'Pelis TV Streaming App', type: 'Mobile App', colour: '#e99c10', shots: [1, 2, 3],
    summary: 'A dark, focused mobile app for movies, shows and live TV.',
    objective: ['Help people find something to watch in fewer taps.', 'Make the premium plans easy to compare.'], features: ['Home with a featured film, genres and live TV', 'Movie page with story, cast, trailers and similar titles', 'Favourites, subscription and settings'], designed: ['Core mobile screens', 'A dark style with one orange accent', 'Reusable cards, buttons and tabs'] },
  { slug: 'midrak', card: 'Midrak AI', client: 'AI legal assistant', tag: 'UI/UX Design', title: 'Midrak AI Legal Assistant', type: 'SaaS Website & Web App', colour: '#0f8f86', shots: [2, 3],
    summary: 'A bilingual workspace that helps legal teams analyze, summarize and flag risks in Arabic and English contracts.',
    objective: ['Explain a technical AI product in plain language.', 'Make contract risks easy to spot and trace.'], features: ['Clause list with risks highlighted', 'Executive summaries and cited answers', 'Arabic and English side by side'], designed: ['Marketing landing page', 'Sign-in and trial flow', 'User and admin areas'] },
  { slug: 'world-cafe', art: 'worldcafe', card: 'World Café', client: 'Facilitated group events', tag: 'Web App', title: 'World Café Event Facilitation App', type: 'Web App', colour: '#407757', shots: [2, 3, 4, 5],
    summary: 'A web app that helps facilitators run table conversations, from seating to the final report.',
    objective: ['Put the whole room on one calm screen.', 'Turn ideas and votes into a report people can use.'], features: ['Live table map', 'Rotation plan that checks itself', 'Voting monitor and downloadable report'], designed: ['Sign-in and dashboard', 'Live control room and rotation', 'Proposals, voting and final report'] },
  { slug: 'benefyr', card: 'Benefyr', client: 'Insurance verification', tag: 'SaaS Design', title: 'Benefyr Front Desk Verification', type: 'Healthcare SaaS', colour: '#0db7b4', shots: [2, 3],
    summary: 'A verification system that helps clinic front desks check a patient’s cover before the visit.',
    objective: ['Make eligibility clear at a glance.', 'Keep checks, visits and invoices in one place.'], features: ['Guided verification from the insurance card', 'History that explains each result', 'Visit tracker by day, week and month'], designed: ['Dashboard and verification flow', 'Visit tracker and patient records', 'Estimates, invoices and settings'] },
  { slug: 'truebrush', card: 'TrueBrush', client: 'Natural oral care store', tag: 'Shopify Design', title: 'TrueBrush Shopify Store', type: 'Shopify Store', colour: '#827c66', shots: [2, 3, 4],
    summary: 'A Shopify store that introduces miswak, a natural tooth stick, as a calm daily ritual.',
    objective: ['Explain an unfamiliar product before asking for the sale.', 'Make single packs and bundles easy to compare.'], features: ['Story-led home page with a pre-order bar', 'Product cards with monthly and one-time prices', 'Product page with gallery, benefits and Shop Pay'], designed: ['Home page', 'Two product pages', 'About and Contact pages'] },
  { slug: 'luri', card: 'Luri.ai', client: 'AI tools for legal work', tag: 'UI/UX Design', title: 'Luri.ai Legal AI Platform', type: 'SaaS Website & Web App', colour: '#4c8fc6', shots: [2, 3, 4],
    summary: 'A website and sign-up journey for AI tools that support law students and attorneys.',
    objective: ['Explain several AI tools under one brand.', 'Make plans and limits easy to compare.'], features: ['Landing page with one clear promise', 'Matching cards for each AI tool', 'Pricing with a monthly and yearly switch'], designed: ['Landing and pricing pages', 'Login, sign-up and payment screens', 'Mobile versions'] },
  { slug: 'nuxeva', card: 'Nuxeva', client: 'AI video editor', tag: 'Web Design', title: 'Nuxeva AI Video Editor Website', type: 'Marketing Website', colour: '#d61fd6', shots: [1, 3], live: 'https://www.nuxeva.ai/',
    summary: 'A landing page for an AI editor that helps creators finish short videos faster.',
    objective: ['Explain an AI product to creative people.', 'Show the editing process instead of describing it.'], features: ['Cinematic hero with one action', 'Numbered workflow with interface views', 'Showcase and pricing sections'], designed: ['Complete landing page', 'Dark visual style', 'Feature illustrations'] },
  { slug: 'pay2win', card: 'Pay2Win', client: 'Game boosting marketplace', tag: 'UI/UX Design', title: 'Pay2Win Game Services Marketplace', type: 'Marketplace', colour: '#7c3aed', shots: [2, 3, 4],
    summary: 'A marketplace where players compare boosting, coaching and account offers in a dark, game-inspired interface.',
    objective: ['Help players find the right service quickly.', 'Build trust around ordering and payment.'], features: ['Quick order card in the hero', 'Service cards with clear prices and benefits', 'Account listings with filters'], designed: ['Landing page', 'Service and marketplace sections', 'A dark visual style'] }
].map(({ art, shots, ...w }) => ({ ...w, image: `${art || w.slug}-card`, hero: `${art || w.slug}-wide`, tall: `${art || w.slug}-tall`, gallery: shots.map((n) => `${art || w.slug}-${n}`), tools: 'Figma' }));

const load = (files) => Object.entries(files).map(([path, f]) => ({ slug: path.split('/').pop().replace('.md', ''), ...f.frontmatter, html: () => f.compiledContent() })).sort((a, b) => a.order - b.order);
export const cases = load(import.meta.glob('../content/cases/*.md', { eager: true }));
export const posts = load(import.meta.glob('../content/blog/*.md', { eager: true }));
export const categories = ['UX design', 'Product design', 'AI and design'];

// The three stacking cards on the home page
export const homeCases = [
  { slug: 'corliva', title: 'Corliva — Running a Home Care Agency From One Place', problem: 'Many roles share the same visits, and a missed one affects a real person.', process: 'I gave each role its own portal and one shared priority queue.', solution: 'A workspace where every item shows its owner and next step.', result: ['Agency setup and portals', 'Shared component set'] },
  { slug: 'monivo', title: 'Monivo — One Money App, Four Points of View', problem: 'Money apps often show everything to everyone.', process: 'I kept the structure steady and changed the content for each person.', solution: 'A clear desktop dashboard and focused mobile home screens.', result: ['Desktop dashboard', 'Mobile app screens'] },
  { slug: 'sevana', title: 'Sevana — One Platform for a Supported Journey', problem: 'Four very different audiences needed help from the same product.', process: 'I gave each audience its own path, built from shared components.', solution: 'A calm website and app with privacy at the front.', result: ['Website and product areas', 'Shared component library'] }
].map((c) => ({ ...c, image: `${c.slug}-card`, summary: works.find((w) => w.slug === c.slug).summary }));

// Projects shown on the home page. All of them are on /work/
export const homeWorks = works.slice(0, 10);

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
// Accepts 2026-06-25, or 2026-06 when only the month is known
export const niceDate = (d) => new Date(d).toLocaleDateString('en-US', { day: d.length > 7 ? 'numeric' : undefined, month: 'long', year: 'numeric', timeZone: 'UTC' });
