import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { TechBadge } from "@/components/common/tech-badge";
import { iconHelper, invertOnDark } from "@/data/icon-helper";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

const marqueeTech = [
  "React",
  "TypeScript",
  "C#",
  "ASP.NET Core",
  "Tailwind CSS",
  "Node.js",
  "MS SQL",
  "Azure",
  "Docker",
  "Git",
  "RestAPI",
  "PHP",
];

export function TechStackSection() {
  return (
    <Section id="tech-stack" aria-labelledby="tech-stack-heading">
      <SectionHeading
        id="tech-stack-heading"
        eyebrow="Tech stack"
        title="Tools I use to ship reliable software."
        description="A practical stack built around React, TypeScript, C#, and the supporting tools needed to design, integrate, deploy, and maintain production systems."
      />

      <div className="logo-marquee" aria-hidden="true" data-aos="fade-up">
        <div className="logo-marquee-track">
          {Array.from({ length: 4 }, (_, copy) => (
            <div className="logo-marquee-group" key={copy}>
              {marqueeTech.map((name) => (
                <span key={name} className="tech-item">
                  <span className="logo-marquee-item">
                    {iconHelper[name] && (
                      <img
                        src={iconHelper[name]}
                        alt=""
                        decoding="async"
                        className={cn(
                          "size-5 object-contain",
                          invertOnDark.has(name) && "dark:invert",
                        )}
                      />
                    )}
                    {name}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="tech-groups">
        {skillGroups.map((group, index) => (
          <article
            key={group.title}
            className="tech-group"
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 70}
          >
            <div className="tech-group-header">
              <h3>{group.title}</h3>
              <span className="tech-group-count">{group.items.length}</span>
            </div>
            <div className="tech-group-items">
              {group.items.map((item) => (
                <span key={item} className="tech-item">
                  <TechBadge name={item} variant="outline" />
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
