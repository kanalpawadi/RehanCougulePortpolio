import React from 'react';

const ROW_ONE = [
  { name: 'Java 21', color: 'bg-orange-500' },
  { name: 'Spring Boot 3', color: 'bg-emerald-500' },
  { name: 'Spring Cloud', color: 'bg-green-600' },
  { name: 'Microservices', color: 'bg-purple-500' },
  { name: 'Hibernate / JPA', color: 'bg-amber-500' },
  { name: 'Apache Kafka', color: 'bg-slate-500' },
  { name: 'Redis', color: 'bg-red-500' },
  { name: 'PostgreSQL', color: 'bg-sky-600' },
  { name: 'MySQL', color: 'bg-blue-500' },
];

const ROW_TWO = [
  { name: 'React.js', color: 'bg-cyan-400' },
  { name: 'JavaScript ES6+', color: 'bg-yellow-400' },
  { name: 'TypeScript', color: 'bg-blue-600' },
  { name: 'Docker', color: 'bg-sky-500' },
  { name: 'AWS', color: 'bg-orange-400' },
  { name: 'Microsoft Azure', color: 'bg-blue-500' },
  { name: 'DSA', color: 'bg-pink-500' },
  { name: 'System Design', color: 'bg-indigo-500' },
  { name: 'OAuth 2.0 / JWT', color: 'bg-rose-500' },
];

function Row({ items, direction }) {
  // Items are duplicated so the -50% translate loops seamlessly
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}>
        {doubled.map((item, i) => (
          <span
            key={`${item.name}-${i}`}
            aria-hidden={i >= items.length}
            className="mx-2 sm:mx-3 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap hover:-translate-y-0.5 transition-transform"
          >
            <span className={`w-2 h-2 rounded-full ${item.color}`} />
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// Two-row infinite scrolling strip of the technologies taught and used
export default function TechMarquee() {
  return (
    <section aria-label="Technologies" className="relative py-8 sm:py-10 bg-cloud-subtle border-y border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <p className="text-center text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-5">
        Technologies I build with &amp; teach
      </p>
      <div className="flex flex-col gap-3 sm:gap-4">
        <Row items={ROW_ONE} direction="left" />
        <Row items={ROW_TWO} direction="right" />
      </div>
    </section>
  );
}
