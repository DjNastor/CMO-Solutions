import React from "react";
import { motion } from "framer-motion";
import {
  BookOpenIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GlobeIcon,
  MicIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";

const topics = ["Royalties", "Publishing", "Split sheets", "SAMRO", "CAPASSO", "SAMPRA"];

const guides = [
  {
    title: "Music publishing basics",
    category: "Foundations",
    readTime: "5 min",
    excerpt: "Understand ownership, splits, and why administration matters before you release.",
    icon: BookOpenIcon,
  },
  {
    title: "Royalties explained simply",
    category: "Royalties",
    readTime: "6 min",
    excerpt: "Learn the difference between performance, mechanical, and neighbouring rights.",
    icon: FileTextIcon,
  },
  {
    title: "Registering your work correctly",
    category: "Registration",
    readTime: "4 min",
    excerpt: "Keep your titles, writers, and identifiers clean so your payouts do not get stuck.",
    icon: GlobeIcon,
  },
  {
    title: "How split sheets protect collaborators",
    category: "Contracts",
    readTime: "3 min",
    excerpt: "Document who wrote what and avoid disputes when the money arrives.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Release checklist for independent artists",
    category: "Workflow",
    readTime: "7 min",
    excerpt: "A simple process for planning, registering, and following up on each release.",
    icon: SparklesIcon,
  },
  {
    title: "Metadata that keeps catalogs clean",
    category: "Distribution",
    readTime: "4 min",
    excerpt: "Why correct metadata helps DSPs, PROs, and your future self.",
    icon: MicIcon,
  },
];

const resources = [
  { name: "SAMRO", desc: "Performance rights", url: "https://www.samro.org.za" },
  { name: "CAPASSO", desc: "Mechanical rights", url: "https://www.capasso.co.za" },
  { name: "SAMPRA", desc: "Neighbouring rights", url: "https://www.sampra.org.za" },
  { name: "RISA", desc: "Recording industry SA", url: "https://www.risa.org.za" },
];

export function KnowledgeHub() {
  return (
    <main className="min-h-screen bg-navy text-white">
      <section className="relative overflow-hidden border-b border-navy-lighter/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-navy to-navy pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-light border border-gold/20 text-gold text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Phusha App · Music industry knowledge hub
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-5">
              Learn the music business.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-100">
                Protect your rights.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed mb-8">
              A clean, focused hub for artists, producers, and songwriters to understand royalties,
              publishing, registrations, and the paperwork that keeps your music income moving.
            </p>

            <div className="max-w-2xl relative mb-8">
              <input
                type="text"
                placeholder="Search topics like royalties, SAMRO, split sheets..."
                className="w-full bg-navy-light border border-navy-lighter rounded-2xl px-5 py-4 pl-14 text-white placeholder:text-gray-500 focus:outline-none focus:border-gold/70 transition-colors"
              />
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>

            <div className="flex flex-wrap gap-3">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="px-4 py-2 rounded-full bg-navy-light border border-navy-lighter text-sm text-gray-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {guides.map((guide, i) => {
                const Icon = guide.icon;
                return (
                  <motion.article
                    key={guide.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-navy-light border border-navy-lighter hover:border-gold/40 rounded-2xl p-6 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-navy border border-gold/20 text-gold">
                        {guide.category}
                      </span>
                      <span className="text-xs text-gray-500">{guide.readTime}</span>
                    </div>

                    <div className="w-11 h-11 rounded-xl bg-navy flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>

                    <h2 className="text-xl font-bold mb-3 group-hover:text-gold transition-colors">
                      {guide.title}
                    </h2>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">{guide.excerpt}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-navy-light border border-navy-lighter rounded-2xl p-6 sticky top-24">
              <h2 className="text-lg font-bold mb-4">Official resources</h2>
              <div className="space-y-3">
                {resources.map((resource) => (
                  <a
                    key={resource.name}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl border border-navy-lighter bg-navy p-4 hover:border-gold/40 transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="font-semibold group-hover:text-gold transition-colors">
                          {resource.name}
                        </div>
                        <div className="text-sm text-gray-500">{resource.desc}</div>
                      </div>
                      <ExternalLinkIcon className="w-4 h-4 text-gray-500 group-hover:text-gold transition-colors shrink-0" />
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-gold/20 bg-gold/10 p-4">
                <div className="text-gold font-semibold mb-2">Phusha App focus</div>
                <p className="text-sm text-gray-300 leading-relaxed">
                  This deployment is now a single-purpose knowledge hub instead of a mixed music-rights dashboard.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
