import Image from "next/image";
import { Eye } from "lucide-react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

type NewsItem = {
  id: string;
  title: string;
  image: string;
  linkedinUrl: string;
  readTime: string;
  views?: number;
};

// Замените linkedinUrl на реальные ссылки на посты; изображения — в public/images/news/ или оставьте URL ниже
const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "Space Energy Is Becoming Infrastructure — Arbell Steps Toward Leading It",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=380&fit=crop",
    linkedinUrl: "https://www.linkedin.com/company/arbell-energy/posts",
    readTime: "1 min read",
    views: 6,
  },
  {
    id: "2",
    title: "Arbell Energy Awarded First Place Audience Choice at Israel Space Week 2026",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=380&fit=crop",
    linkedinUrl: "https://www.linkedin.com/company/arbell-energy/posts",
    readTime: "1 min read",
    views: 13,
  },
  {
    id: "3",
    title: "Arbell Energy Joins Drive TLV's 10th Fastlane Cohort",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=380&fit=crop",
    linkedinUrl: "https://www.linkedin.com/company/arbell-energy/posts",
    readTime: "1 min read",
    views: 40,
  },
  {
    id: "4",
    title: "Winner of the Honda Xcelerator Ventures — 2050 Vision Challenge",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=380&fit=crop",
    linkedinUrl: "https://www.linkedin.com/company/arbell-energy/posts",
    readTime: "1 min read",
    views: 43,
  },
];

export function NewsSection() {
  return (
    <section id="news" className="border-t border-[var(--border)] bg-bg px-6 py-24 md:px-12 md:py-[96px]">
      <RevealWrapper>
        <SectionChip>News</SectionChip>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <h2
          className="mb-2 text-ink font-extrabold leading-[1.05] tracking-[-1.8px]"
          style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
        >
          News
        </h2>
      </RevealWrapper>
      <RevealWrapper delay={0.1}>
        <p className="mb-10 text-[16px] leading-[1.6] text-muted">
          Stay updated on our latest news about Arbell Energy.
        </p>
      </RevealWrapper>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {newsItems.map((item, i) => (
          <RevealWrapper key={item.id} delay={0.12 + i * 0.06}>
            <a
              href={item.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-white shadow-[var(--shadow)] transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow-lg)]"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-bg2">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="mb-1.5 text-[11px] text-muted">{item.readTime}</span>
                <h3 className="mb-2 text-[14px] font-bold leading-snug text-ink line-clamp-3 group-hover:text-sun">
                  {item.title}
                </h3>
                {item.views != null && (
                  <div className="mt-auto flex items-center gap-1 text-[11px] text-muted">
                    <Eye size={12} strokeWidth={2} className="shrink-0" />
                    <span>{item.views}</span>
                  </div>
                )}
              </div>
            </a>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
