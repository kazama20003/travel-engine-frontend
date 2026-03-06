import { ArrowUpRight } from "lucide-react";

const blogPosts = [
  "Key benefits of my portfolio",
  "Reasons to go responsive",
  "How to keep your SEO rankings",
];

export function HomeBlogSection() {
  return (
    <section className="mt-10 rounded-[10px] bg-white/45 px-5 py-7 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[34px] font-semibold tracking-tight text-[#0E1320] sm:text-[42px]">
          Blog
        </h2>
        <button className="rounded-[10px] bg-[#1925AA] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-90">
          View More
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {blogPosts.map((title) => (
          <article
            key={title}
            className="rounded-[10px] bg-white/35 p-5 transition duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[28px] font-semibold leading-[1.1] tracking-tight text-[#0E1320]">
                {title}
              </h3>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#1925AA]" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
