import { TeamMemberCard } from "@/components/TeamMemberCard";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

// Add photos to public/team/ — see public/team/README.md for filenames
const coreTeam = [
  {
    initials: "LB",
    name: "Lior Bar-Shalom",
    role: "Co-Founder & CEO",
    bio: "International entrepreneur with proven track record in strategic alliances and commercialization of advanced innovations. B.A. Business Management, Ruppin Academic Center.",
    photo: "/team/lior-bar-shalom.jpg",
    linkedin: "https://www.linkedin.com/in/liorbarshalom/",
  },
  {
    initials: "MA",
    name: "Matan Arbell",
    role: "Co-Founder & CTO",
    bio: "Electrical engineer & nanotechnology scientist. M.Sc. Electro-Optical Engineering, Ben-Gurion University. Decade at Broadcom developing silicon chips.",
    photo: "/team/matan-arbell.jpg",
    linkedin: "https://www.linkedin.com/in/matanarbell/",
  },
  {
    initials: "RL",
    name: "Ronen Lago",
    role: "Chief Strategy",
    bio: "20+ years leading breakthrough technologies. Former Head of Security & Innovation at Daimler AG. CTO at Lockheed Martin and Israel Aerospace Industries. 2+ successful exits.",
    photo: "/team/ronen-lago.jpg",
    linkedin: "https://www.linkedin.com/in/ronenlago/",
  },
  {
    initials: "SS",
    name: "Shemel Siman-Tov",
    role: "COO",
    bio: "20+ years leading high-end technology projects, from R&D to field implementation. Mechanical engineer specialized in rapid prototyping. Proven track record of bridging the gap between complex technological capabilities and market demand.",
    photo: "/team/shemel-siman-tov.jpg",
    linkedin: "https://www.linkedin.com/in/shemelsimantov/",
  },
  {
    initials: "YA",
    name: "Yarden Arad",
    role: "R&D & Product",
    bio: "Cum Laude, B.Sc. Materials Engineering & Physics, Technion. Experience at H2Pro and Helios. Led cross-functional teams from concept to implementation.",
    photo: "/team/yarden-arad.jpg",
    linkedin: "https://www.linkedin.com/in/yardenarad/",
  },
];

const advisors = [
  {
    name: "Ruud Peters",
    role: "IP & Business Consultant",
    bio: "Former Chief IP Officer, Philips. Twice inducted into the IP Hall of Fame. Built one of the world's most profitable IP operations.",
  },
  {
    name: "Dr. Daniella Atzmony",
    role: "Patent Law & Innovation",
    bio: "Veteran patent attorney & startup adviser. CISO at Biostaq.IO. Chair of Israel's Forum of In-House IP Managers.",
  },
  {
    name: "Zvi Hauser",
    role: "Japan-Israel Relations",
    bio: "30 years experience including Israeli Secretary of State. Co-founder Japan-Israel Innovation Platform.",
  },
  {
    name: "Prof. Dr. Heiko Seif",
    role: "Space & Mobility Innovation",
    bio: "PhD engineer. Former BMW Group executive. Founder Alpha Build GmbH. Galileo Masters space-tech jury member.",
  },
  {
    name: "Amit Paz",
    role: "Utility-Scale Solar",
    bio: "Co-founder of Enlight. Senior roles at Enlight and Baran Group. MBA Reichman, B.Sc. Civil Engineering, Technion.",
  },
  {
    name: "Oded Shafir",
    role: "Business Strategy",
    bio: "Former Partner at Shaldor. Advised companies from startups to $5B+ global corporations. Dual summa cum laude, Technion. MBA Tel Aviv University.",
  },
];

export function Team() {
  return (
    <section id="team" className="bg-bg px-6 py-24 md:px-12 md:py-[96px]">
      <RevealWrapper>
        <SectionChip>The Team</SectionChip>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <div className="mb-3.5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2
            className="text-ink font-extrabold leading-[1.05] tracking-[-1.8px]"
            style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
          >
            The people who will
            <br />
            <em className="font-serif font-normal italic text-sun">execute</em> this
            roadmap
          </h2>
          <p className="max-w-[360px] text-[15px] font-normal leading-[1.55] text-muted md:text-right">
            Scientists, engineers, and strategists united by a conviction that
            solar&apos;s next chapter requires new materials.
          </p>
        </div>
      </RevealWrapper>
      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 md:gap-4 lg:items-stretch">
        {coreTeam.map((member, i) => (
          <RevealWrapper key={member.name} delay={0.08 + i * 0.08} className="h-full min-h-0">
            <TeamMemberCard member={member} />
          </RevealWrapper>
        ))}
      </div>
      <div className="mt-12">
        <RevealWrapper>
          <div className="mb-4 text-xs font-bold uppercase tracking-wider text-muted">
            Advisory Board
          </div>
        </RevealWrapper>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {advisors.map((adv) => (
            <RevealWrapper key={adv.name}>
              <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border2)]">
                <div className="mb-0.5 text-sm font-extrabold text-ink">
                  {adv.name}
                </div>
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--sun-dark)]">
                  {adv.role}
                </div>
                <p className="text-xs leading-[1.5] text-muted">{adv.bio}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
