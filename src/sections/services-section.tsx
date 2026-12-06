import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  return (
    <Section id="services" aria-labelledby="services-heading">
      <SectionHeading
        id="services-heading"
        eyebrow="Services"
        title="How I can help your business."
        description="From a single API integration to a complete business platform, I work across the full stack with a focus on maintainability and real operational value."
      />

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className="service-card"
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 80}
            >
              <span className="service-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="service-icon" aria-hidden="true">
                <Icon className="size-5" />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-tags">
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="services-cta" data-aos="fade-up">
        <p>Not sure which service fits your project?</p>
        <a
          href="#hire-me"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-10 gap-2 px-4 text-sm",
          )}
        >
          Let's talk it through
          <ArrowRight className="size-4" />
        </a>
      </div>
    </Section>
  );
}
