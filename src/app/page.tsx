import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 sm:py-32">
        <div className="max-w-2xl">
          <p className="text-blue-600 font-medium text-sm mb-4 tracking-wide uppercase">
            Senior Software Engineer
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
            Hi, I&apos;m Rahil Sharma
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Senior Software Engineer with 11 years of experience architecting scalable, cloud-native distributed
            systems across supply chain and healthcare domains. I specialise in microservices, serverless architectures
            on AWS, and leading engineering teams to deliver high-availability, high-performance platforms.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Projects
            </a>
            <Link
              href="/cv"
              className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              View CV
            </Link>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Projects</h2>
          <p className="text-gray-500 mb-10">A selection of work I&apos;ve led across enterprise and beyond.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-gray-900">{project.title}</h3>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-700 transition-colors"
                        aria-label="GitHub"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-700 transition-colors"
                        aria-label="Live site"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      {recentPosts.length > 0 && (
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Recent Posts</h2>
                <p className="text-gray-500">Thoughts on engineering and technology.</p>
              </div>
              <Link
                href="/blog"
                className="text-sm text-blue-600 font-medium hover:underline hidden sm:block"
              >
                All posts &rarr;
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <p className="text-xs text-gray-400 mb-2">{post.date}</p>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                </Link>
              ))}
            </div>
            <div className="mt-8 sm:hidden">
              <Link href="/blog" className="text-sm text-blue-600 font-medium hover:underline">
                All posts &rarr;
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h2>
          <p className="text-gray-500 mb-10">Feel free to reach out — I&apos;m always open to interesting conversations.</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:rahil.sharma11@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send an Email
            </a>
            <a
              href="https://www.linkedin.com/in/rahil-sharma/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/rahil110393"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

const projects = [
  {
    title: "Supply Planning Platform",
    description:
      "Architected an attribute-based, multi-tenant supply planning system for a global supply chain client. Led microservices re-architecture that reduced cross-service latency by 30% and built CI/CD pipelines that cut release cycles by 40%.",
    tags: ["Node.js", "TypeScript", "AWS Lambda", "DynamoDB", "Microservices"],
    github: null,
    live: null,
  },
  {
    title: "Healthcare API Platform",
    description:
      "Delivered mission-critical backend APIs for a healthcare client achieving 99.9% uptime. Established comprehensive testing (unit, contract, performance) that reduced production incidents by 60% and integrated multiple downstream systems for real-time event-driven data exchange.",
    tags: ["Node.js", "TypeScript", "Jest", "Pact", "PostgreSQL", "AWS"],
    github: null,
    live: null,
  },
  {
    title: "Real-Time Data Sync Engine",
    description:
      "Built an AWS AppSync-based real-time data synchronisation solution, reducing data inconsistency issues by 45%. Optimised PostgreSQL queries and DynamoDB schema design for high-performance, high-throughput access patterns.",
    tags: ["AWS AppSync", "GraphQL", "Vue.js", "DynamoDB", "PostgreSQL"],
    github: null,
    live: null,
  },
  {
    title: "KYC Automation System",
    description:
      "Designed and delivered an automated client onboarding and KYC workflow system, reducing client onboarding time by 50% through SPA modernisation from legacy architecture using AngularJS.",
    tags: ["AngularJS", "Node.js", "Webpack", "SPA"],
    github: null,
    live: null,
  },
];
