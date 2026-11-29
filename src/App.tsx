import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd69] focus-visible:ring-offset-2';
const action = `inline-flex min-h-11 items-center justify-between gap-6 text-sm font-medium ${focus}`;
const wrap = 'mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16';
const muted = 'text-[var(--muted)]';
const panel = 'border border-[var(--line)] bg-[var(--panel)]';
const pages = [
  ['/', 'Home'], ['/about', 'About us'], ['/technology', 'Technology'],
  ['/solutions', 'Solutions'], ['/careers', 'Careers'], ['/apps', 'Applications'],
  ['/publications', 'Publications'], ['/press', 'Press & media'], ['/contact', 'Contact'],
];
const areas = [
  { slug: 'aerial-systems', title: 'Unmanned aerial systems', short: 'Aerial systems', tag: 'AIR',
    image: 'photo-1473968512647-3e447244af8f', headline: 'A new perspective on flight.',
    text: 'Explore the engineering behind unmanned flight, connecting platform configuration, sensing, control, and the requirements of the mission.',
    features: ['Platform concepts', 'Autonomous navigation', 'Payload integration', 'Flight verification'] },
  { slug: 'space-systems', title: 'Space systems', short: 'Space systems', tag: 'SPACE',
    image: 'photo-1446776811953-b23d57bd21aa', headline: 'Think beyond the horizon.',
    text: 'Start with the mission, then consider how spacecraft architecture, structural design, subsystems, and ground interfaces work together.',
    features: ['Mission architecture', 'CubeSat concepts', 'Subsystem integration', 'Ground interfaces'] },
  { slug: 'components', title: 'Aerospace components', short: 'Components', tag: 'ENGINEERING',
    image: 'photo-1556388158-158ea5ccacbd', headline: 'Every detail has a mission.',
    text: 'Consider the building blocks of a larger system: the structures, electronics, and interfaces that turn an idea into an integrated design.',
    features: ['Structural concepts', 'Avionics interfaces', 'Thermal considerations', 'Verification planning'] },
  { slug: 'optical-systems', title: 'Optical & sensing systems', short: 'Optical & sensing', tag: 'SENSING',
    image: 'photo-1451187580459-43490279c0fa', headline: 'Clarity in a complex world.',
    text: 'Explore how optical sensing and data interpretation can support situational understanding, with the application and its constraints at the centre.',
    features: ['Sensor integration', 'Optical concepts', 'Data interpretation', 'Application studies'] },
];
const services = [
  { slug: 'mission-analysis', title: 'Mission analysis', label: 'PLANNING & MODELLING',
    text: 'Define the mission before defining the solution. Connect operational requirements with a considered analysis of constraints and trade-offs.',
    features: ['Mission requirements', 'Route & scenario studies', 'Environmental constraints', 'Performance modelling'] },
  { slug: 'ground-control', title: 'Ground control systems', label: 'INTERFACES & OPERATIONS',
    text: 'Explore the connection between people, platforms, and mission information, from operator workflows to system-level interfaces.',
    features: ['Operator workflows', 'Telemetry requirements', 'Mission interfaces', 'Failsafe planning'] },
  { slug: 'engineering', title: 'Engineering & consultancy', label: 'DESIGN & COLLABORATION',
    text: 'Bring structure to a complex engineering challenge through discovery, concept development, interface definition, and verification planning.',
    features: ['Concept development', 'Systems integration', 'Design reviews', 'Manufacturing considerations'] },
];
const principles = [
  ['Curiosity', 'Challenge assumptions. Ask better questions before reaching for an answer.'],
  ['Precision', 'Make the details matter. Bring technical rigour to every decision.'],
  ['Collaboration', 'Connect perspectives. Move forward with a shared understanding.'],
];

function Icon({ name = 'arrow' }: { name?: string }) {
  const paths: Record<string, string> = {
    arrow: 'M5 19 19 5M5 5h14v14', menu: 'M3 6h18M3 12h18M3 18h18',
    close: 'm6 6 12 12M6 18 18 6', moon: 'M20 15a8 8 0 0 1-11-11 9 9 0 1 0 11 11Z',
    sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  };
  return <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={paths[name] || paths.arrow} /></svg>;
}

function Photo({ id, alt, className = '' }: { id: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <svg role="img" aria-label={alt} className={className} viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <rect width="1200" height="700" fill="#011f63" /><circle cx="850" cy="520" r="420" fill="#263b5c" />
    <path d="m150 440 700-180-340 240 10-120Z" fill="#d9dfe7" /><path d="m0 610 1200-200" stroke="#f5cd69" />
  </svg> : <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=85`} alt={alt} onError={() => setFailed(true)} className={className} />;
}

function Link({ to, children, primary = false, className = '' }: { to: string; children: ReactNode; primary?: boolean; className?: string }) {
  return <a href={`#${to}`} className={`${action} ${primary ? 'bg-[#f5cd69] px-6 py-4 text-[#011f63] hover:bg-[#ffe2a0]' : 'border-b border-current py-2'} ${className}`}>{children}<Icon /></a>;
}

function Heading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="max-w-3xl"><p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.19em]"><span className="h-px w-8 bg-[#f5cd69]" />{eyebrow}</p>
    <h1 className="text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.08] font-medium tracking-[-0.05em]">{title}</h1>
    {text && <p className={`mt-6 max-w-2xl text-base leading-8 ${muted}`}>{text}</p>}
  </div>;
}

function Principles() {
  return <div className="grid gap-8 md:grid-cols-3">{principles.map(([title, text], i) => <article key={title} className="min-w-0 border-t border-[var(--line)] pt-6">
    <span className="text-xs font-medium text-[var(--accent)]">0{i + 1} / OUR MINDSET</span>
    <h3 className="mt-4 text-2xl font-medium">{title}</h3><p className={`mt-3 text-sm leading-7 ${muted}`}>{text}</p>
  </article>)}</div>;
}

function Callout({ title = 'Your ambition. Our next conversation.', subject = 'General enquiry' }: { title?: string; subject?: string }) {
  return <section className="bg-[#d9dfe7] text-[#011f63]"><div className={`${wrap} flex flex-wrap items-center justify-between gap-8 py-14`}>
    <div><p className="mb-3 text-xs tracking-[0.18em]">LET’S LOOK FURTHER, TOGETHER</p><h2 className="max-w-2xl text-3xl font-medium tracking-tight md:text-4xl">{title}</h2></div>
    <Link to={`/contact?subject=${encodeURIComponent(subject)}`} primary>Start a conversation</Link>
  </div></section>;
}

function Home() {
  return <>
    <section className="relative isolate bg-[#011f63] text-white">
      <Photo id="photo-1446776811953-b23d57bd21aa" alt="Earth’s illuminated horizon from orbit" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#06152e]/85 via-[#06152e]/65 to-[#06152e]/95" />
      <div className={`${wrap} flex min-h-[660px] flex-col items-center justify-center py-20 text-center lg:min-h-[740px]`}>
        <p className="mb-7 text-xs tracking-[0.24em] text-[#f5cd69]">MILES AEROSPACE / AMBITION. ENGINEERED.</p>
        <h1 className="text-[clamp(3.2rem,7vw,6.5rem)] leading-[1.04] font-medium tracking-[-0.055em]">Beyond limits.<br />Towards <span className="text-[#f5cd69]">what’s next.</span></h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-slate-200">From the possibilities of flight to the frontiers of space.<br className="hidden md:block" /> A new venture. A precise mindset. A higher ambition.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-6"><Link to="/technology" primary>Explore our technology</Link><Link to="/about">Discover Miles</Link></div>
      </div>
      <div className={`${wrap} flex justify-between gap-4 border-t border-white/25 py-6 text-xs tracking-[0.16em]`}><span>AIR. SPACE. POSSIBILITY.</span><span>A CLEAR VISION. A HIGHER STANDARD.</span></div>
    </section>
    <section className={`${wrap} py-20 lg:py-24`}>
      <div className="mb-14 grid gap-8 lg:grid-cols-2"><div><p className="mb-5 text-xs tracking-[0.19em]">THIS IS MILES AEROSPACE</p><h2 className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">Big thinking.<br />Grounded in precision.</h2></div>
        <div><p className={`max-w-xl text-base leading-8 ${muted}`}>The future starts with asking better questions. Miles Aerospace brings a forward-looking perspective to aerospace engineering, connecting ambitious ideas with purposeful thinking.</p><Link to="/about" className="mt-5">Our story & mission</Link></div></div>
      <Principles />
    </section>
    <section className="bg-[var(--secondary)]"><div className={`${wrap} py-20`}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6"><h2 className="text-4xl font-medium tracking-tight">A connected perspective.</h2><Link to="/technology">All technology areas</Link></div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{areas.map((area, i) => <a href={`#/technology/${area.slug}`} key={area.slug} className={`group min-w-0 ${panel} ${focus}`}>
        <div className="h-52 overflow-hidden"><Photo id={area.image} alt={area.title} className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" /></div>
        <div className="p-6"><p className="text-xs tracking-[0.14em] text-[var(--accent)]">0{i + 1} / {area.tag}</p><h3 className="mt-4 text-xl font-medium">{area.title}</h3><span className={`${action} mt-5 w-full`}>Explore area<Icon /></span></div>
      </a>)}</div>
    </div></section>
    <Callout />
  </>;
}

function About({ mission }: { mission: boolean }) {
  return <>
    <section className={`${wrap} py-16 lg:py-24`}><Heading eyebrow="WHO WE ARE" title={mission ? 'Purpose in every possibility.' : 'Independent thinking. Shared ambition.'} text="Aerospace asks us to think further, work precisely, and connect disciplines. That is the mindset behind Miles Aerospace." />
      <div className="mt-10 flex gap-7 border-b border-[var(--line)]">{[['/about', 'Our vision'], ['/about/mission', 'Our mission']].map(([path, label]) => <a key={path} href={`#${path}`} aria-current={(mission === path.endsWith('mission')) ? 'page' : undefined} className={`${action} border-b-2 py-4 ${mission === path.endsWith('mission') ? 'border-[#f5cd69]' : 'border-transparent'}`}>{label}</a>)}</div>
      <div className="my-16 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]"><Photo id={mission ? areas[0].image : areas[1].image} alt={mission ? 'Aerial platform in flight' : 'Earth from orbit'} className="h-80 w-full object-cover lg:h-[430px]" />
        <div><p className="mb-5 text-xs tracking-[0.18em] text-[var(--accent)]">{mission ? 'OUR MISSION' : 'OUR VISION'}</p><h2 className="text-3xl font-medium tracking-tight md:text-4xl">{mission ? 'Turn ambition into a clear way forward.' : 'A future shaped by thoughtful engineering.'}</h2>
          <p className={`mt-6 text-base leading-8 ${muted}`}>{mission ? 'Our purpose is to connect bold aerospace ideas with disciplined problem-solving, starting with a clear understanding of the mission, its constraints, and the people it serves.' : 'We envision a more connected aerospace ecosystem, where curiosity crosses disciplines and progress is measured by meaningful, well-understood outcomes.'}</p>
          <Link to="/solutions" className="mt-6">How we approach a challenge</Link></div></div>
      <Principles />
    </section><Callout title="A shared challenge. A better next step." />
  </>;
}

function Technology({ slug }: { slug?: string }) {
  const selected = areas.find(area => area.slug === slug);
  const [open, setOpen] = useState<string | null>(null);
  if (selected) return <Detail title={selected.title} label={selected.tag} text={selected.text} features={selected.features} image={selected.image} back="/technology" />;
  return <><section className={`${wrap} py-16 lg:py-24`}><Heading eyebrow="TECHNOLOGY" title="Four perspectives. One higher ambition." text="A connected view of aerial platforms, space systems, components, and sensing. Explore each area to see the engineering questions that shape our thinking." />
    <p className={`mt-7 border-l-2 border-[#f5cd69] pl-4 text-sm leading-6 ${muted}`}>Exploration areas, not a catalogue of released products. Specifications and availability will be published when confirmed.</p>
    <div className="mt-14 space-y-8">{areas.map((area, i) => <article key={area.slug} className={`${panel} grid overflow-hidden lg:grid-cols-2`}>
      <Photo id={area.image} alt={area.title} className={`h-72 w-full object-cover lg:h-full lg:min-h-[360px] ${i % 2 ? 'lg:order-2' : ''}`} />
      <div className="min-w-0 p-7 lg:p-10"><p className="text-xs tracking-[0.17em] text-[var(--accent)]">0{i + 1} / {area.tag}</p><h2 className="mt-4 text-3xl font-medium tracking-tight">{area.title}</h2><p className={`mt-5 text-sm leading-7 ${muted}`}>{area.text}</p>
        <button onClick={() => setOpen(open === area.slug ? null : area.slug)} aria-expanded={open === area.slug} aria-controls={`features-${area.slug}`} className={`${action} mt-5 w-full border-t border-[var(--line)] pt-4`}>Engineering focus<span>{open === area.slug ? '−' : '+'}</span></button>
        {open === area.slug && <ul id={`features-${area.slug}`} className={`mt-3 grid gap-3 text-sm ${muted}`}>{area.features.map(f => <li key={f}>— {f}</li>)}</ul>}
        <Link to={`/technology/${area.slug}`} className="mt-5">Explore in detail</Link></div>
    </article>)}</div>
  </section><Callout /></>;
}

function Detail({ title, label, text, features, image = areas[0].image, back = '/solutions' }: { title: string; label: string; text: string; features: string[]; image?: string; back?: string }) {
  return <><section className={`${wrap} py-12`}><Link to={back}>Back to {back === '/technology' ? 'technology' : 'solutions'}</Link>
    <div className="mt-10 grid gap-10 lg:grid-cols-2"><Heading eyebrow={label} title={title} text={text} /><Photo id={image} alt={title} className="h-80 w-full object-cover lg:h-96" /></div>
    <h2 className="mt-16 text-3xl font-medium tracking-tight">Start with the right questions.</h2>
    <div className="my-8 grid gap-5 md:grid-cols-2">{features.map((f, i) => <article key={f} className={`${panel} p-7`}><p className="text-xs text-[var(--accent)]">0{i + 1} / FOCUS AREA</p><h3 className="mt-4 text-xl font-medium">{f}</h3><p className={`mt-3 text-sm leading-7 ${muted}`}>Define the requirements, consider the trade-offs, and agree what evidence is needed to move forward.</p></article>)}</div>
    <p className={`mb-6 text-sm ${muted}`}>Technical scope, deliverables, and availability are subject to discussion. No product qualification is implied.</p>
  </section><Callout title={`Let’s discuss ${title.toLowerCase()}.`} subject={title} /></>;
}

function Solutions({ slug }: { slug?: string }) {
  const [sector, setSector] = useState('Industry');
  const selected = services.find(s => s.slug === slug);
  if (selected) return <Detail {...selected} />;
  const contexts: Record<string, string[]> = {
    Industry: ['Infrastructure inspection', 'Environmental monitoring', 'Logistics studies', 'Commercial surveying'],
    Government: ['Emergency response', 'Public infrastructure', 'Environmental observation', 'Space programmes'],
    Research: ['Scientific missions', 'Atmospheric studies', 'Technology demonstration', 'Academic collaboration'],
  };
  return <><section className={`${wrap} py-16 lg:py-24`}><Heading eyebrow="SOLUTIONS & SERVICES" title="Your mission is the starting point." text="From an early question to a defined engineering brief, a thoughtful solution begins with understanding the operating context." />
    <div className="mt-14 grid gap-6 lg:grid-cols-3">{services.map((service, i) => <article key={service.slug} className={`${panel} flex min-w-0 flex-col p-8`}><p className="text-xs tracking-[0.14em] text-[var(--accent)]">0{i + 1} / {service.label}</p><h2 className="mt-6 text-2xl font-medium">{service.title}</h2><p className={`my-5 text-sm leading-7 ${muted}`}>{service.text}</p><Link to={`/solutions/${service.slug}`} className="mt-auto">Explore service</Link></article>)}</div>
    <div className="mt-20 grid gap-10 lg:grid-cols-2"><div><h2 className="text-4xl font-medium tracking-tight">Different contexts.<br />A considered approach.</h2><p className={`mt-5 text-base leading-8 ${muted}`}>Potential application contexts for discussion—not claims of completed contracts or current deployments.</p></div><div>
      <div className="flex flex-wrap gap-3">{Object.keys(contexts).map(s => <button key={s} aria-pressed={sector === s} onClick={() => setSector(s)} className={`${action} border px-5 py-3 ${sector === s ? 'border-[#011f63] bg-[#011f63] text-white' : 'border-[var(--line)]'}`}>{s}</button>)}</div>
      <ul className="mt-6">{contexts[sector].map(context => <li key={context} className="flex justify-between border-b border-[var(--line)] py-4 text-sm">{context}<Icon /></li>)}</ul></div></div>
  </section><Callout /></>;
}

function Careers() {
  const [category, setCategory] = useState('Technical');
  const fields = category === 'Technical' ? ['Aerospace & systems engineering', 'Software & autonomy', 'Assembly, integration & testing'] : ['Business development', 'Operations & supply chain', 'Programme coordination'];
  return <><section className={`${wrap} py-16 lg:py-24`}><Heading eyebrow="CAREERS AT MILES" title="Your next chapter. A shared horizon." text="Great engineering starts with curious people. Discover the disciplines and mindset that can help shape a new aerospace venture." />
    <div className="mt-12 grid gap-12 lg:grid-cols-2"><Photo id={areas[2].image} alt="Aircraft on an airfield" className="h-80 w-full object-cover lg:h-full" /><div><h2 className="text-3xl font-medium">Find your perspective.</h2><div className="my-6 flex gap-3">{['Technical', 'Business'].map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)} className={`${action} border px-5 py-3 ${category === c ? 'bg-[#011f63] text-white' : 'border-[var(--line)]'}`}>{c}</button>)}</div>
      {fields.map(field => <div key={field} className="border-b border-[var(--line)] py-4"><h3 className="text-lg font-medium">{field}</h3><p className={`mt-2 text-sm ${muted}`}>Discipline of interest · No vacancy announced</p></div>)}
      <p className={`mt-6 text-sm leading-7 ${muted}`}>Confirmed opportunities, locations, and application details will appear here when available.</p><Link to="/contact?subject=Careers" className="mt-5">Prepare a careers enquiry</Link></div></div>
    <div className="mt-16"><Principles /></div>
    <aside className="mt-12 border-l-4 border-[#8b1e1e] bg-[var(--notice)] p-6"><h2 className="text-lg font-medium">Recruitment safety</h2><p className={`mt-2 text-sm leading-7 ${muted}`}>Verify any opportunity through an official company contact before sharing personal documents or making a payment. This preview does not accept applications or CV uploads.</p></aside>
  </section></>;
}

function Apps() {
  return <><section className={`${wrap} py-16 lg:py-24`}><Heading eyebrow="SOFTWARE APPLICATIONS" title="Connect the mission. Clarify the picture." text="A dedicated space for the digital side of aerospace, adapted from the previous site’s applications structure." />
    <div className="mt-12 grid gap-6 md:grid-cols-2">{[
      ['Mission intelligence', 'Explore the role of airspace information, environmental context, and data visualisation in planning.', ['Information visualisation', 'Environmental context', 'Planning workflows']],
      ['Ground control interfaces', 'Consider how mission planning, telemetry, and operator workflows can connect in a clear interface.', ['Mission interfaces', 'Telemetry concepts', 'Operator experience']],
    ].map(([title, text, features]) => <article key={String(title)} className={`${panel} p-8`}><span className="inline-block bg-[#d9dfe7] px-3 py-2 text-xs text-[#011f63]">CONCEPT AREA / NOT RELEASED</span><h2 className="mt-6 text-3xl font-medium">{title}</h2><p className={`mt-5 text-base leading-8 ${muted}`}>{text}</p><ul className={`my-6 space-y-3 text-sm ${muted}`}>{(features as string[]).map(f => <li key={f}>— {f}</li>)}</ul><Link to={`/contact?subject=${encodeURIComponent(String(title))}`}>Discuss an application</Link></article>)}</div>
    <p className={`mt-8 text-sm ${muted}`}>No Miles application downloads or live telemetry services have been announced.</p>
  </section><Callout /></>;
}

function Editorial({ press }: { press: boolean }) {
  return <><section className="grid bg-[#1b1b1b] text-white md:grid-cols-2"><Photo id={press ? areas[0].image : areas[1].image} alt={press ? 'Aerial systems perspective' : 'Space research perspective'} className="h-72 w-full object-cover md:h-full md:min-h-[430px]" /><div className="flex flex-col justify-center p-8 md:p-12 lg:p-16"><p className="mb-6 text-xs tracking-[0.2em] text-[#f5cd69]">{press ? 'NEWSROOM' : 'KNOWLEDGE & DISCOVERY'}</p><h1 className="text-5xl font-medium tracking-[-0.04em] lg:text-6xl">{press ? 'Press & media.' : 'Research & publications.'}</h1><span className="mt-8 h-1 w-16 bg-[#f5cd69]" /></div></section>
    <section className={`${wrap} py-16 lg:py-20`}><div className={`${panel} p-8 md:p-12`}><p className="text-xs tracking-[0.15em] text-[var(--accent)]">{press ? 'COMPANY UPDATES' : 'PUBLICATION LIBRARY'}</p><h2 className="mt-5 text-3xl font-medium">{press ? 'A new story is taking shape.' : 'Evidence worth sharing.'}</h2><p className={`mt-5 max-w-2xl text-base leading-8 ${muted}`}>{press ? 'Official Miles Aerospace announcements and media resources will appear here. There are no published press releases in this preview.' : 'This library is reserved for approved Miles Aerospace papers, technical notes, and research updates. No publications have been released here yet.'}</p></div>
      <div className="mt-12 grid gap-8 md:grid-cols-2"><div><h2 className="text-3xl font-medium">{press ? 'For the media.' : 'Better questions, together.'}</h2><p className={`mt-5 text-base leading-8 ${muted}`}>{press ? 'Prepare an interview request, company information enquiry, or request for approved brand assets.' : 'Explore a research conversation around shared questions, methods, and potential areas of academic collaboration. No institutional partnerships are claimed.'}</p><Link to={`/contact?subject=${press ? 'Media%20enquiry' : 'Research%20collaboration'}`} className="mt-6">{press ? 'Prepare a media enquiry' : 'Explore collaboration'}</Link></div>
        {press && <div className={`${panel} p-7`}><h3 className="text-lg font-medium">The Miles identity</h3><div className="my-5 flex h-12 overflow-hidden" aria-label="Brand colours: navy, charcoal, gold, silver, off-white and red" role="img">{['#011f63', '#1b1b1b', '#f5cd69', '#d9dfe7', '#f8fafc', '#8b1e1e'].map(c => <span key={c} style={{ backgroundColor: c }} className="flex-1" />)}</div><p className={`text-sm leading-7 ${muted}`}>Navy leads. Gold highlights. Silver adds structure. Off-white creates space. Charcoal anchors dark surfaces. Red signals important notices.</p></div>}
      </div>
    </section></>;
}

type Draft = { name: string; email: string; organisation: string; subject: string; message: string };
function Contact({ initialSubject }: { initialSubject: string }) {
  const [draft, setDraft] = useState<Draft>(() => {
    try { const saved = JSON.parse(localStorage.getItem('miles-enquiry-draft') || '{}'); return { name: saved.name || '', email: saved.email || '', organisation: saved.organisation || '', subject: initialSubject || saved.subject || 'General enquiry', message: saved.message || '' }; }
    catch { return { name: '', email: '', organisation: '', subject: initialSubject || 'General enquiry', message: '' }; }
  });
  const [status, setStatus] = useState('');
  const field = `mt-2 min-h-12 w-full border border-[var(--line)] bg-[var(--panel)] px-4 py-3 text-base ${focus}`;
  return <section className={`${wrap} py-16 lg:py-24`}><Heading eyebrow="CONTACT MILES" title="A conversation can change the trajectory." text="Have a challenge to solve, an idea to explore, or a partnership in mind? Start by telling us what matters." />
    <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.3fr]"><div><h2 className="text-3xl font-medium">Let’s find the way forward.</h2><p className={`mt-5 text-base leading-8 ${muted}`}>Prepare an enquiry for the Miles Aerospace team. Official contact details will be added when confirmed; previous-company addresses have not been reused.</p>
      <aside className="mt-8 border-l-4 border-[#8b1e1e] bg-[var(--notice)] p-6"><h3 className="font-medium">Local draft only</h3><p className={`mt-3 text-sm leading-7 ${muted}`}>This preview saves text on this device. Nothing is emailed, uploaded, or sent to Miles Aerospace. Please do not include sensitive information.</p></aside></div>
      <form className="grid min-w-0 gap-5 md:grid-cols-2" onSubmit={e => { e.preventDefault(); try { localStorage.setItem('miles-enquiry-draft', JSON.stringify({ ...draft, savedAt: new Date().toISOString() })); setStatus(`Draft saved on this device at ${new Date().toLocaleTimeString()}. No message was sent.`); } catch { setStatus('Unable to save in this browser. Please copy your message.'); } }}>
        {([['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['organisation', 'Organisation', 'text'], ['subject', 'Subject', 'text']] as const).map(([key, label, type]) => <label key={key} className="min-w-0 text-sm">{label}<input aria-label={label} type={type} required={key !== 'organisation'} className={field} value={draft[key]} onChange={e => { setDraft({ ...draft, [key]: e.target.value }); setStatus(''); }} /></label>)}
        <label className="text-sm md:col-span-2">Your message<textarea aria-label="Your message" required rows={6} className={`${field} resize-y`} value={draft.message} onChange={e => setDraft({ ...draft, message: e.target.value })} /></label>
        <div className="flex flex-wrap gap-5 md:col-span-2"><button type="submit" className={`${action} bg-[#011f63] px-6 py-4 text-white`}>Save enquiry draft<Icon /></button><button type="button" className={`${action} px-3`} onClick={() => { try { localStorage.removeItem('miles-enquiry-draft'); setDraft({ name: '', email: '', organisation: '', subject: 'General enquiry', message: '' }); setStatus('Local draft cleared.'); } catch { setStatus('Unable to clear browser storage.'); } }}>Clear draft</button></div><p role="status" className="text-sm md:col-span-2">{status}</p>
      </form></div>
  </section>;
}

export default function App() {
  const [location, setLocation] = useState(() => window.location.hash.slice(1) || '/');
  const [menu, setMenu] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('miles-theme') === 'dark'; } catch { return false; } });
  const main = useRef<HTMLElement>(null);
  const [path, query = ''] = location.split('?');
  const subject = new URLSearchParams(query).get('subject') || '';
  const title = pages.find(([p]) => p === path)?.[1] || 'Explore Miles';
  useEffect(() => {
    const change = () => { setLocation(window.location.hash.slice(1) || '/'); setMenu(false); window.scrollTo(0, 0); main.current?.focus(); };
    window.addEventListener('hashchange', change); return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => { document.title = `${title} | Miles Aerospace`; }, [title]);
  useEffect(() => { try { localStorage.setItem('miles-theme', dark ? 'dark' : 'default'); } catch { /* Theme remains available in this session. */ } }, [dark]);
  const theme = {
    '--bg': dark ? '#1b1b1b' : '#f8fafc', '--panel': dark ? '#25272c' : '#ffffff',
    '--secondary': dark ? '#20232a' : '#eef1f5', '--ink': dark ? '#f8fafc' : '#011f63',
    '--muted': dark ? '#d9dfe7' : '#475569', '--line': dark ? '#555d6b' : '#c5ccd7',
    '--accent': dark ? '#f5cd69' : '#755719', '--notice': dark ? '#352325' : '#f5eaea',
    colorScheme: dark ? 'dark' : 'light',
  } as CSSProperties;
  let content: ReactNode;
  if (path === '/') content = <Home />;
  else if (path === '/about' || path === '/about/mission') content = <About mission={path.endsWith('/mission')} />;
  else if (path === '/technology' || path.startsWith('/technology/')) content = <Technology slug={path.split('/')[2]} />;
  else if (path === '/solutions' || path.startsWith('/solutions/')) content = <Solutions slug={path.split('/')[2]} />;
  else if (path === '/careers') content = <Careers />;
  else if (path === '/apps') content = <Apps />;
  else if (path === '/publications' || path === '/press') content = <Editorial press={path === '/press'} />;
  else if (path === '/contact') content = <Contact key={location} initialSubject={subject} />;
  else content = <section className={`${wrap} py-24`}><Heading eyebrow="404 / OFF COURSE" title="Let’s get you back on course." /><Link to="/" className="mt-8">Return home</Link></section>;
  return <div style={theme} className="min-h-screen overflow-x-hidden bg-[var(--bg)] font-sans text-[var(--ink)] transition-colors duration-200 motion-reduce:transition-none">
    <a href="#main-content" onClick={e => { e.preventDefault(); main.current?.focus(); }} className={`sr-only fixed left-4 top-4 z-50 bg-[#f5cd69] p-4 text-[#011f63] focus:not-sr-only ${focus}`}>Skip to content</a>
    <header className="relative z-30 border-b border-[var(--line)] bg-[var(--panel)]">
      <div className={`${wrap} flex h-24 items-center justify-between gap-4`}>
        <a href="#/" aria-label="Miles Aerospace home" className={`${action} shrink-0 gap-3`}>
          {logoFailed ? <span className="text-xl tracking-[0.1em]">MILES</span> : <img src="/images/miles-logo.png" alt="Miles" onError={() => setLogoFailed(true)} className="h-14 w-20 bg-white object-contain" />}
          <span className="border-l border-[var(--line)] py-2 pl-3 text-xs tracking-[0.16em]">AEROSPACE</span>
        </a>
        <nav aria-label="Main navigation" className="hidden min-w-0 gap-6 xl:flex">{pages.slice(1, 5).map(([p, label]) => <a key={p} href={`#${p}`} aria-current={path.startsWith(p) ? 'page' : undefined} className={`${action} border-b-2 ${path.startsWith(p) ? 'border-[#f5cd69]' : 'border-transparent'}`}>{label}</a>)}</nav>
        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <button onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to default light mode' : 'Switch to dark mode'} aria-pressed={dark} title={dark ? 'Switch to default mode' : 'Switch to dark mode'} className={`${action} justify-center border border-[var(--line)] px-3`}><Icon name={dark ? 'sun' : 'moon'} /><span className="hidden md:inline">{dark ? 'Dark' : 'Default'}</span></button>
          <a href="#/contact" className={`${action} hidden bg-[#011f63] px-5 py-3 text-white lg:inline-flex`}>Let’s talk<Icon /></a>
          <button className={`${action} justify-center px-3`} aria-label={menu ? 'Close site menu' : 'Open all pages'} aria-expanded={menu} aria-controls="site-menu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
      </div>
      {menu && <nav id="site-menu" aria-label="All pages" className="absolute inset-x-0 top-full border-b border-[var(--line)] bg-[var(--panel)] shadow-xl"><div className={`${wrap} grid gap-x-12 py-6 md:grid-cols-3`}>{pages.map(([p, label]) => <a key={p} href={`#${p}`} aria-current={path === p ? 'page' : undefined} className={`${action} border-b border-[var(--line)] py-4`}>{label}<Icon /></a>)}</div></nav>}
    </header>
    <main id="main-content" ref={main} tabIndex={-1} className="min-h-[65vh] outline-none">{content}</main>
    <footer className="border-t border-[var(--line)] bg-[var(--panel)]">
      <div className={`${wrap} grid gap-10 py-14 lg:grid-cols-[1.2fr_2fr]`}><div><a href="#/" className={`${action} text-xl tracking-[0.13em]`}>MILES AEROSPACE</a><p className={`mt-4 text-sm ${muted}`}>Looking further. Moving forward.</p></div><nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 md:grid-cols-3">{pages.slice(1).map(([p, label]) => <a key={p} href={`#${p}`} className={`${action} py-2`}>{label}</a>)}</nav></div>
      <div className={`${wrap} flex flex-wrap justify-between gap-5 border-t border-[var(--line)] py-6 text-xs ${muted}`}><span>© {new Date().getFullYear()} Miles Aerospace.</span><span>Precision. Purpose. Possibility.</span><button onClick={() => { window.scrollTo({ top: 0, behavior: 'auto' }); }} className={`min-h-11 ${focus}`}>BACK TO TOP ↑</button></div>
    </footer>
  </div>;
}
