// Projects, case studies and blog posts.
// Projects are the list below. Case studies and posts are the Markdown files in src/content.
// Add an item or a file and its page is created for you.
// Pictures use the art name, or the slug if there is none: <slug>-card for lists, <slug>-wide for the top of the page, <slug>-tall for the home slider, <slug>-1, -2... for screens.

export const works = [
  { slug: 'genesis-landlord', art: 'genesis', card: 'Genesis Landlord', client: 'Property service platform', tag: 'SaaS Design', title: 'Genesis Landlord Service Platform', type: 'Multi-role Web App', colour: '#123d99', shots: [2, 3, 4],
    summary: 'A service platform for UK rented homes that connects tenants, landlords, agents, contractors and office staff.',
    objective: ['Give every role a clear portal of its own.', 'Keep one shared record of each home, repair and visit.'], features: ['Tenant home with rent, visits and a to-do list', 'Six-step repair tracker', 'Guided repair form with emergency advice'], designed: ['User flows for each role', 'Tenant, landlord, supervisor and office portals', 'Sign-in and invitation screens'] },
  { slug: 'corliva', card: 'Corliva', client: 'Home care management', tag: 'SaaS Design', title: 'Corliva Home Care ERP', type: 'SaaS ERP', colour: '#105cbc', shots: [2, 3, 4],
    summary: 'An ERP for home care agencies that brings visits, caregivers, clients and compliance into one workspace.',
    objective: ['Show each person the work that needs them today.', 'Make gaps in visit cover impossible to miss.'], features: ['Priority work queue with clear owners', 'Visit page with care plan and full history', 'Users, roles and branches'], designed: ['Four-step agency setup', 'Portals for admin, care and HR roles', 'A shared component set'] },
  { slug: 'monivo', card: 'Monivo', client: 'Personal and business finance', tag: 'Web & Mobile App', title: 'Monivo Finance Platform', type: 'Fintech Web & Mobile App', colour: '#ea580c', shots: [2, 3],
    summary: 'A finance platform for balances, spending and approvals, designed for desktop and mobile.',
    objective: ['Serve individuals, owners, employees and admins with one system.', 'Keep several currencies easy to compare.'], features: ['Wallet cards for each currency', 'Company card with limit and freeze', 'Approval and risk queues'], designed: ['Desktop dashboard', 'Eight mobile screens', 'Desktop and mobile components'] },
  { slug: 'kasastay', card: 'KasaStay', client: 'Property booking marketplace', tag: 'Web & Mobile App', title: 'KasaStay Property Marketplace', type: 'Marketplace Web & Mobile App', colour: '#08bdb8', shots: [2, 3],
    summary: 'A marketplace for guesthouses, hotels, rentals and commercial property in Cameroon.',
    objective: ['Help guests trust a place before they book.', 'Keep short stays, long stays and commercial property easy to tell apart.'], features: ['Search-first website in French', 'Verified listings with reviews and clear prices', 'Admin panel with platform analytics'], designed: ['Marketing website', 'Guest and property owner mobile screens', 'Admin dashboard'] },
  { slug: 'sevana', card: 'Sevana', client: 'Mental wellbeing platform', tag: 'Web Design', title: 'Sevana Mental Wellbeing Platform', type: 'Website & Web App', colour: '#6b9788', shots: [2, 3, 4],
    summary: 'A calm, private place for people living with serious mental illness, and the people who care for them, to see what is changing and share it with those who can help.',
    objective: ['Speak to individuals, care partners, family and professionals without overwhelming any of them.', 'Make privacy and control clear from the first screen.'], features: ['A tailored page for each audience', 'Daily check-ins and a timeline of life and health events', 'A crisis support bar with direct help'], designed: ['Responsive marketing website', 'Product areas for each role, plus admin', 'A shared component library'] },
  { slug: 'lifelaunch', card: 'LifeLaunch', client: 'Career, money and life skills', tag: 'SaaS Design', title: 'LifeLaunch AI Life Skills Dashboard', type: 'SaaS Web App', colour: '#f06a2a', shots: [2, 3],
    summary: 'An AI companion that helps people make steady progress in career, money, emotional wellness, life skills and relationships.',
    objective: ['Bring five areas of life into one friendly dashboard.', 'Turn big goals into small actions people can finish this week.'], features: ['Daily snapshot of mood, stress, energy and focus', 'Weekly roadmap with core actions and micro-goals', 'Check-ins, Ask AI and a resource library'], designed: ['Landing page', 'Sign-in and onboarding', 'Dashboard, weekly plan, check-in and settings screens'] },
  { slug: 'midrak', card: 'Midrak AI', client: 'AI legal assistant', tag: 'UI/UX Design', title: 'Midrak AI Legal Assistant', type: 'SaaS Website & Web App', colour: '#0f8f86', shots: [2, 3],
    summary: 'A bilingual workspace that helps legal teams analyze, summarize and flag risks in Arabic and English contracts.',
    objective: ['Explain a technical AI product in plain language.', 'Make contract risks easy to spot and trace.'], features: ['Clause list with risks highlighted', 'Executive summaries and cited answers', 'Arabic and English side by side'], designed: ['Marketing landing page', 'Sign-in and trial flow', 'User and admin areas'] },
  { slug: 'world-cafe', art: 'worldcafe', card: 'World Café', client: 'Facilitated group events', tag: 'Web App', title: 'World Café Event Facilitation App', type: 'Web App', colour: '#407757', shots: [2, 3, 4, 5],
    summary: 'A web app that helps facilitators run table conversations, from seating to the final report.',
    objective: ['Put the whole room on one calm screen.', 'Turn ideas and votes into a report people can use.'], features: ['Live table map', 'Rotation plan that checks itself', 'Voting monitor and downloadable report'], designed: ['Sign-in and dashboard', 'Live control room and rotation', 'Proposals, voting and final report'] },
  { slug: 'benefyr', card: 'Benefyr', client: 'Insurance verification', tag: 'SaaS Design', title: 'Benefyr Front Desk Verification', type: 'Healthcare SaaS', colour: '#0db7b4', shots: [2, 3],
    summary: 'A verification system that helps clinic front desks check a patient’s cover before the visit.',
    objective: ['Make eligibility clear at a glance.', 'Keep checks, visits and invoices in one place.'], features: ['Guided verification from the insurance card', 'History that explains each result', 'Visit tracker by day, week and month'], designed: ['Dashboard and verification flow', 'Visit tracker and patient records', 'Estimates, invoices and settings'] },
  { slug: 'nuxeva', card: 'Nuxeva', client: 'AI video editor', tag: 'Web Design', title: 'Nuxeva AI Video Editor Website', type: 'Marketing Website', colour: '#d61fd6', shots: [1, 3],
    summary: 'A landing page for an AI editor that helps creators finish short videos faster.',
    objective: ['Explain an AI product to creative people.', 'Show the editing process instead of describing it.'], features: ['Cinematic hero with one action', 'Numbered workflow with interface views', 'Showcase and pricing sections'], designed: ['Complete landing page', 'Dark visual style', 'Feature illustrations'] },
  { slug: 'ovro', card: 'Ovro', client: 'AI real estate video engine', tag: 'Web Design', title: 'Ovro Real Estate Video Website', type: 'Marketing Website', colour: '#0b66ff', shots: [2, 3],
    summary: 'A website for an AI product that turns ordinary listing photos into cinematic property videos.',
    objective: ['Show the value of the product within seconds.', 'Make an automated process feel simple and trustworthy.'], features: ['Video-led hero section', 'Side-by-side comparison with the traditional workflow', 'Four clear steps from upload to publishing'], designed: ['Complete landing page', 'Light and dark versions', 'Icons and section patterns'] },
  { slug: 'mbti-career-test', art: 'mbti', card: 'MBTI Career Test', client: 'Personality and career discovery', tag: 'Web Design', title: 'MBTI Career Test Web App', type: 'Web App', colour: '#c99d6d', shots: [2, 3],
    summary: 'A web app that helps people discover their personality preferences and explore careers that suit them.',
    objective: ['Make a long personality test feel inviting.', 'Help people move from their result to a career idea.'], features: ['A three-step introduction to the test', 'Pages for types, temperaments and functions', 'Several visual directions to compare'], designed: ['Home page concepts in light and dark', 'Content pages for the 16 types', 'An editorial typography system'] },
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
export const homeWorks = works.slice(0, 8);

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
// Accepts 2026-06-25, or 2026-06 when only the month is known
export const niceDate = (d) => new Date(d).toLocaleDateString('en-US', { day: d.length > 7 ? 'numeric' : undefined, month: 'long', year: 'numeric', timeZone: 'UTC' });
