// Everything shared across the site lives here. Change it once and every page updates.
// Facts come from Nouman’s LinkedIn details and Figma project sheet.
import sizes from './image-sizes.json';

// Adds the folder the site is served from, such as /Nouman-Website on GitHub Pages, to an internal address
export const to = (path) => (path?.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + path : path);

// Sizes come from image-sizes.json as [width, height, [smaller widths]]. Smaller copies are named <name>-w640.webp and so on.
export const img = (name) => {
  const [width, height, small] = sizes[name] || [], src = to(`/images/${name}.webp`);
  return { src, width, height, srcset: small && [...small.map((w) => `${to(`/images/${name}-w${w}.webp`)} ${w}w`), `${src} ${width}w`].join(', ') };
};

const common = 'Turning complex problems into simple, user-friendly products, from early research to developer handoff.';

export const site = {
  blog: false, // the blog is hidden: to bring it back, set true and rename src/pages/_blog to src/pages/blog
  draft: true, // while true, search engines are asked not to list the site
  name: 'Nouman',
  lastName: 'Farooq', // appears in grey under the first name
  hello: 'Hey there. I’m',
  intro: 'I turn complex problems into simple, user-friendly products for web, mobile and SaaS.',
  award: 'Product Designer at SiliconNexus',
  role: ['Product', 'Designer'],
  availability: 'Available for new projects',
  audience: '4,500+', audienceLabel: 'LinkedIn followers', audienceNote: 'Design with purpose. Results with impact.',
  description: 'Portfolio of Nouman Farooq, a product designer creating UI/UX for SaaS, dashboards and mobile apps.',
  email: 'noumanfarooq2002@gmail.com',
  whatsapp: '+92 311 4064121', // opens a WhatsApp chat from the contact sections; leave empty to hide it
  location: 'Lahore, Punjab, Pakistan',
  based: 'Based in Lahore, Pakistan',
  bookingUrl: '/contact/', // or your Calendly link
  formEndpoint: '', // address of a form service (Formspree, Basin, your own API); receives JSON by POST
  youtubeId: '', // the part after "v=" in a YouTube link; empty plays the local clip instead
  // Icons available: linkedin, mail, dribbble, behance, instagram, facebook
  socials: [
    { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/noumanfarooqdesign' },
    { name: 'Behance', icon: 'behance', href: 'https://www.behance.net/muhammadnouman2002' },
    { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/nouman.design/' },
    { name: 'Email', icon: 'mail', href: 'mailto:noumanfarooq2002@gmail.com' }
  ]
};
export const linkedin = site.socials[0].href;
export const whatsapp = `https://wa.me/${site.whatsapp.replace(/\D/g, '')}`;
export const behance = site.socials[1].href;
export const instagram = site.socials[2].href;

export const nav = [
  { label: 'Home', href: to('/') },
  { label: 'About', href: to('/about/') },
  { label: 'Services', href: to('/service/') },
  { label: 'Case Study', href: to('/case-study/') },
  ...(site.blog ? [{ label: 'Blog', href: to('/blog/') }] : []),
  { label: 'Contact', href: to('/contact/') }
];

export const text = {
  services: 'Website, SaaS, UI/UX and graphic design that puts users first and keeps every screen purposeful.',
  common,
  blog: 'Thoughts on UX, product design and working with AI, first shared on my LinkedIn.',
  industries: 'From home care and finance to legal AI, each project starts with the people who will use it and the problem they need solved.'
};

// Logos shown in the moving strip and on the About page, taken from the project files. Pictures: logo-<id>
export const clients = [
  ['genesis', 'Landlord Service Plans'], ['corliva', 'Corliva'], ['kasastay', 'KasaStay'], ['nuxeva', 'Nuxeva'],
  ['worldcafe', 'World Café'], ['midrak', 'Midrak AI'], ['benefyr', 'Benefyr'], ['lifelaunch', 'LifeLaunch'], ['sevana', 'Sevana'],
  ['bizfred', 'BizFred'], ['truebrush', 'TrueBrush by Modern Pilgrim'], ['pelis', 'Pelis TV'], ['apttool', 'Apt-Tool']
].map(([id, name]) => ({ logo: `logo-${id}`, name }));

export const about = {
  dark: ['I’m Nouman, a product designer turning complex problems into simple,', 'user-friendly products.'],
  light: ['I design web, mobile and SaaS products end to end,', 'from early research to developer handoff.'],
  page: ['I’m Nouman Farooq, a product designer at SiliconNexus with a computer science degree,', 'designing web apps, mobile apps and SaaS dashboards.'],
  counters: [
    { value: 3, suffix: '+', label: 'Years of Experience' }, // number given by Nouman
    { value: 50, suffix: '+', label: 'Projects' }, // number given by Nouman
    { value: 3, suffix: '', label: 'Product Teams' } // SiliconNexus, HangulSoft, Luri
  ],
  timeline: [
    { title: 'Research', text: 'Run user research and usability reviews to find friction and understand what people need.' },
    { title: 'Flows & Wireframes', text: 'Turn product requirements into user flows and wireframes before any visual design.' },
    { title: 'Prototype & UI', text: 'Design high-fidelity screens and interactive prototypes to test ideas before development.' },
    { title: 'Handoff & QA', text: 'Work closely with developers, from reusable components and clean files through to QA.' }
  ]
};

const steps = ['Research & Requirements', 'Flows & Wireframes', 'Interface Design', 'Prototype & Handoff'];
export const services = [
  {
    title: 'UI/UX Design', text: 'I turn product requirements into user flows, wireframes and high-fidelity interfaces that feel natural to use.', points: ['User flows, wireframes & prototypes', 'User research & usability reviews'],
    headline: 'User-Centered Design That Solves Real Problems', lead: 'Every screen, button and workflow should have a purpose. I design experiences that simplify complexity and help people reach their goals.',
    checks: ['Clear user flows', 'Interactive prototypes', 'Usability reviews', 'Developer-ready files'],
    tools: ['Figma', 'Adobe XD', 'Figma Make', 'Prototyping', 'Design Systems'], process: 'From understanding the problem to a tested, buildable interface.',
    steps: ['Understanding users, pain points and business goals.', 'Mapping journeys and structure before visual design.', 'High-fidelity screens built from reusable components.', 'Testing ideas, then handing over clean files to developers.'],
    form: 'User flows, wireframes, high-fidelity screens and prototypes for web and mobile products.'
  },
  {
    title: 'SaaS Design', text: 'I design dashboards and web apps that make complex data and busy workflows easy to understand.', points: ['Dashboards & admin panels', 'Reusable components & design systems'],
    headline: 'SaaS Products That Make Complexity Feel Simple', lead: 'Dashboards, onboarding, settings and admin tools, designed as one consistent and scalable system.',
    checks: ['Dashboards and data views', 'Onboarding and account flows', 'User and admin roles', 'Scalable design systems'],
    tools: ['Figma', 'Design Systems', 'Claude Design', 'Lovable', 'Vibe Coding'], process: 'Structuring complex products so people can find their way.',
    steps: ['Listing roles, tasks and the data each person needs.', 'Organising navigation and key flows for every role.', 'Consistent screens from a shared component library.', 'Prototypes for review, followed by handoff and QA.'],
    form: 'Dashboards, web apps and admin tools designed as one consistent, scalable system.'
  },
  {
    title: 'Website Design', text: 'I design responsive websites and landing pages that explain a product clearly on every screen size.', points: ['Landing pages & marketing sites', 'Shopify & WordPress design'],
    headline: 'Responsive Websites With a Clear Story', lead: 'Design is communication. I shape pages that guide visitors, explain the offer and lead to a clear next step.',
    checks: ['Responsive on every device', 'Clear page structure', 'Landing pages with one goal', 'Shopify theme design'],
    tools: ['Figma', 'Webflow', 'WordPress', 'HTML', 'CSS', 'Bootstrap'], process: 'Creating modern websites that are easy to read and use.',
    steps: ['Understanding the goal, audience and content.', 'Structuring the story and hierarchy of each page.', 'Responsive layouts for desktop, tablet and mobile.', 'Clickable prototype and developer-ready design files.'],
    form: 'Responsive websites, landing pages and Shopify themes with a clear story and next step.'
  },
  {
    title: 'Graphic Design', text: 'I create logos, brand assets and social media graphics that keep a product looking consistent everywhere.', points: ['Logo & brand assets', 'Social media & marketing graphics'],
    headline: 'Brand Visuals That Stay Consistent', lead: 'Logos, brand assets and marketing creatives that carry the same look from the product to social media.',
    checks: ['Logo design', 'Brand assets', 'Social media creatives', 'Marketing graphics'],
    tools: ['Adobe Illustrator', 'Photoshop', 'Canva', 'Figma'], stepNames: ['Brand & Audience', 'Concepts & Sketches', 'Visual Design', 'Refine & Deliver'], process: 'Giving a product a recognisable look beyond its interface.',
    steps: ['Learning about the brand, audience and message.', 'Exploring directions through sketches and layouts.', 'Producing graphics for web, social and marketing.', 'Refining from feedback and delivering organised files.'],
    form: 'Logos, brand assets, social media creatives and marketing graphics.'
  }
// projects shown in each service's pictures: home page row, then the two on the Services page
].map((s, i) => ({ ...s, image: `svc-${i + 1}`, shows: [['Monivo', 'KasaStay', 'Monivo'], ['Corliva', 'Genesis Landlord', 'Corliva'], ['Sevana', 'Sevana', 'TrueBrush'], ['Pay2Win', 'LifeLaunch', 'Pay2Win']][i], pageImages: [`svc-page-${i * 2 + 1}`, `svc-page-${i * 2 + 2}`], steps: s.steps.map((t, n) => ({ title: (s.stepNames || steps)[n], text: t })) }));

export const why = [
  { title: 'Problem First', text: 'Great design is about solving real problems. I start with user behaviour, pain points and business goals, not decoration.' },
  { title: 'End-to-End Design', text: 'One designer from early research and wireframes to high-fidelity UI, developer handoff and QA.' },
  { title: 'Built With Developers', text: 'A computer science degree and hands-on HTML, CSS and JavaScript help me design things that can be built.' },
  { title: 'AI-Assisted Speed', text: 'Figma Make, Claude Design and vibe coding help me turn ideas into something you can try, sooner.' }
];

export const philosophy = ['Design isn’t about screens.', 'It’s about solving real problems.', 'The best products feel effortless to use.'];

export const edge = [
  { title: 'UI / UX Design', text: 'Intuitive, user-centered interfaces built on clear flows, research and usability reviews.', skills: ['User flows', 'Wireframes', 'Prototypes', 'Usability'] },
  { title: 'Design Systems', text: 'Reusable components that keep web apps, mobile apps and dashboards consistent as they grow.', skills: ['Figma', 'Components', 'Responsive UI', 'Handoff'] },
  { title: 'AI-Assisted Design', text: 'Moving beyond static screens to build and validate ideas faster. It doesn’t replace design thinking, it amplifies it.', skills: ['Figma Make', 'Claude Design', 'Lovable', 'Vibe coding'] },
  { title: 'Front-End Basics', text: 'Knowing how interfaces are built makes for realistic designs and smoother work with developers.', skills: ['HTML', 'CSS', 'JavaScript', 'WordPress'] }
];

// Recommendations from LinkedIn, in their authors' own words. The longer two are shortened to whole sentences.
export const testimonials = [
  { name: 'Hina Imran Butt', role: 'Frontend Developer', quote: 'I recommend Nouman as a UI/UX Designer. He consistently delivers clean, user-centered designs and translates complex requirements into intuitive interfaces. Professional, detail-oriented, and a strong collaborator.' },
  { name: 'Abu Bakar Shahid', role: 'UI/UX Designer at Silicon Nexus', quote: 'During our time working together, I found them to be creative, hardworking, and always focused on delivering clean and user-friendly designs.' },
  { name: 'Zagham Shahzad', role: 'Founder & CEO, UX Engineer', quote: 'I had the pleasure of working with Muhammad Nouman and was consistently impressed by his creativity, professionalism, and attention to detail.' }
];

// Jobs and education, from Nouman’s CV and LinkedIn. The home page shows the short version, the About page shows everything.
// projects: [name, what it is, page on this site if there is one]
export const jobs = [
  { title: 'SiliconNexus', role: 'Product Designer, web, mobile and SaaS', icon: 'job-siliconnexus', years: 'Feb 2026 - Present', label: 'Full-time, on-site', place: 'Lahore, Pakistan',
    text: 'Designed 15+ SaaS, web and mobile products, turning business requirements into intuitive user experiences in close collaboration with clients and developers.',
    projects: [['KasaStay', 'Real estate marketplace', 'kasastay'], ['Midrak AI', 'Legal companion platform', 'midrak'], ['LifeLaunch AI', 'AI-powered life navigation platform', 'lifelaunch'], ['Nuxeva AI', 'Video editing platform', 'nuxeva']] },
  { title: 'HangulSoft', role: 'Product and Graphic Designer', icon: 'job-hangulsoft', years: 'Feb 2024 - Jan 2026', label: 'Full-time, remote', place: 'Lahore, Pakistan',
    text: 'Designed 10+ scalable digital products, turning complex SaaS workflows into intuitive, high-converting user experiences while managing brand visuals and collateral.',
    projects: [['BizFred', 'Freelancing SaaS platform', 'bizfred'], ['TrueBrush', 'Shopify product', 'truebrush'], ['Pelis', 'Movie entertainment app', 'pelis']] },
  { title: 'Luri', role: 'Product Designer, California-based team', icon: 'job-luri', years: 'Aug 2024 - Nov 2024', label: 'Part-time, remote', place: 'California, United States',
    text: 'Designed the core web platform of a US-based startup from end to end, simplifying complex workflows and creating marketing visuals to support brand growth.',
    projects: [['Luri.ai', 'Law firm SaaS platform', 'luri']] }
];
export const education = [
  { title: 'Lahore Garrison University', role: 'Bachelor’s degree, Computer Science', icon: 'job-education', years: 'Oct 2021 - Jul 2025', label: 'Education' },
  { title: 'Defence Degree College', role: 'ICS, Computer Science', icon: 'job-education', years: '2020', label: 'Education' }
];
export const experience = [...jobs, ...education];
export const languages = [['English', 'Professional'], ['Urdu', 'Native'], ['Hindko', 'Native']];
export const toolkit = [['Figma', 'UI design and prototyping'], ['Adobe XD', 'UI design and prototyping'], ['Adobe Illustrator', 'Creative design'], ['Adobe Photoshop', 'Creative design'], ['Lovable', 'Vibe coding and design'], ['Claude', 'UX research and design']];

export const cta = {
  title: 'Have a Complex Problem That Needs a Simple Product?',
  text: 'Tell me what you’re building and who it’s for. Let’s shape it into something people enjoy using.',
  trust: 'Design with purpose. Results with impact.', facts: [['50+', 'Projects'], ['4.5K+', 'LinkedIn followers']]
};

// Set a price (a number, in US dollars) and it replaces "On request" everywhere.
export const plans = [
  { slug: 'starter-plan', name: 'Starter Plan', price: null, text: 'Best for a landing page or a small website', features: ['UI/UX design for a few key screens', 'Frontend design', 'Wireframes and structure', 'Responsive layouts', 'Organised Figma files'] },
  { slug: 'professional-plan', name: 'Professional Plan', price: null, popular: true, text: 'Best for a complete website or mobile app', features: ['Full UI/UX design', 'Frontend design', 'User flows and wireframes', 'Interactive prototype', 'Reusable components', 'Developer handoff'] },
  { slug: 'premium-plan', name: 'Premium Plan', price: null, text: 'Best for SaaS products and complex dashboards', features: ['End-to-end product design', 'Frontend design', 'Research and usability review', 'User and admin areas', 'Design system', 'Developer handoff and QA'] }
];
export const priceOf = (plan) => (plan.price ? `$${plan.price}` : 'On request');
export const customPlan = { title: 'Custom UI/UX Design Plan', text: 'Every project is unique, and sometimes standard plans don’t cover all your needs. The Custom Plan is designed around yours.' };
export const budgets = ['Less than $5K', '$5K - $10K', '$10K - $20K', '$20K - $50K', 'More than $50K'];
export const formServices = [...services.map((s) => ({ title: s.title, text: s.form })), { title: 'Frontend Development', text: 'Frontend development turns designs into fast, accessible pages that work in every browser and on every screen.' }];

export const industries = [
  { title: 'Healthcare & Wellness', tag: 'Corliva', image: 'corliva-card' }, { title: 'Property & Real Estate', tag: 'KasaStay', image: 'kasastay-card' },
  { title: 'Legal & AI', tag: 'Midrak AI', image: 'midrak-card' }, { title: 'Finance', tag: 'Monivo', image: 'monivo-card' }
];

export const faqs = [
  { q: 'What kind of products do you design?', a: 'Web apps, SaaS dashboards, mobile apps, websites and landing pages. I also create logos, brand assets and marketing graphics.' },
  { q: 'Which tools do you use?', a: 'Figma is my main tool for interfaces, prototypes and design systems. I also use Photoshop, Illustrator, Webflow and AI tools such as Figma Make and Claude Design.' },
  { q: 'Do you work with remote teams?', a: 'Yes. I have worked remotely with HangulSoft and with Luri, a team in California, collaborating across time zones.' },
  { q: 'What will my developers receive?', a: 'Organised Figma files with reusable components, responsive screens and a clickable prototype. I stay involved through handoff and QA.' },
  { q: 'How do we get started?', a: 'Send a short note about your product, who it is for and what you need. I will reply by email with questions and next steps.' }
];
