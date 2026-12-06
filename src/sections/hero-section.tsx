import { ArrowDown, ArrowRight, Download, Sparkles } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SocialLinks } from "@/components/common/social-links";
import { TechBadge } from "@/components/common/tech-badge";
import { Typewriter } from "@/components/typewriter";
import { buttonVariants } from "@/components/ui/button";
import { education, experiences } from "@/data/experiences";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const graduationYear =
    education[0]?.year.split(/[–-]/).pop()?.trim() ?? "2025";

  const stats = [
    { value: projects.length, label: "Featured projects" },
    { value: experiences.length, label: "Professional roles" },
    { value: graduationYear, label: "BSIT graduate" },
  ];

  return (
    <Section id="home" className="hero" aria-labelledby="home-heading">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-status" data-aos="fade-up">
            <span className="hero-status-dot" aria-hidden="true" />
            {profile.availability}
          </div>

          <p className="hero-kicker" data-aos="fade-up" data-aos-delay="50">
            Hello, I'm
          </p>

          <h1
            id="home-heading"
            className="hero-title"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {profile.firstName}{" "}
            <span className="text-gradient">{profile.lastName}</span>
          </h1>

          <p className="hero-role" data-aos="fade-up" data-aos-delay="150">
            <Typewriter text={profile.shortRole} speed={80} />
          </p>

          <p className="hero-role-sub" data-aos="fade-up" data-aos-delay="150">
            Technical Consultant · Freelance
          </p>

          <p className="hero-summary" data-aos="fade-up" data-aos-delay="200">
            {profile.summary}
          </p>

          <div className="hero-actions" data-aos="fade-up" data-aos-delay="250">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 gap-2 px-5 text-sm",
              )}
            >
              View projects
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#hire-me"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 px-5 text-sm",
              )}
            >
              Hire me
              <Sparkles className="size-4" />
            </a>
            <a
              href={asset(profile.resume)}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-resume"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <SocialLinks className="hero-socials" />
          </div>

          <div className="hero-stats" data-aos="fade-up" data-aos-delay="350">
            {stats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
          <div className="hero-portrait-glow" aria-hidden="true" />
          <div className="hero-portrait-frame">
            <img
              src={asset("/me.jpg")}
              alt={`Portrait of ${profile.name}`}
              width={960}
              height={960}
              decoding="async"
              fetchPriority="high"
              className="hero-portrait-image"
            />
            <div className="hero-portrait-overlay" aria-hidden="true" />
            <div className="hero-portrait-caption">
              <span className="hero-portrait-name">{profile.name}</span>
              <span className="hero-portrait-role">{profile.shortRole}</span>
            </div>
          </div>

          <div
            className="hero-chip hero-chip--top"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <TechBadge name="React" />
          </div>
          <div
            className="hero-chip hero-chip--bottom"
            data-aos="zoom-in"
            data-aos-delay="450"
          >
            <TechBadge name="C#" />
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <a href="#about">
          Scroll to explore
          <ArrowDown className="size-4" />
        </a>
      </div>
    </Section>
  );
}
