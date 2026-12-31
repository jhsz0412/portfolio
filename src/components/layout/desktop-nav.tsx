import { ArrowRight } from "lucide-react";
import { navItems } from "@/data/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DesktopNavProps = {
  activeId?: string;
  homePath?: string;
};

export function DesktopNav({ activeId, homePath = "" }: DesktopNavProps) {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {navItems.map((item) =>
        item.cta ? (
          <a
            key={item.id}
            href={`${homePath}#${item.id}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "ml-2 h-9 gap-2 px-4 text-xs",
            )}
          >
            {item.label}
            <ArrowRight className="size-3.5" />
          </a>
        ) : (
          <a
            key={item.id}
            href={`${homePath}#${item.id}`}
            className="nav-link"
            data-active={activeId === item.id}
            aria-current={activeId === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ),
      )}
    </nav>
  );
}
