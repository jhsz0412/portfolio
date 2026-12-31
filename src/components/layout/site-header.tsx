import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { sectionIds } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

const noSections: string[] = [];

export function SiteHeader({ projectPage = false }: { projectPage?: boolean }) {
  const scrolled = useScrolled();
  const homeActiveId = useActiveSection(projectPage ? noSections : sectionIds);
  const activeId = projectPage ? "projects" : homeActiveId;
  const homePath = projectPage ? asset("/") : "";
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (query.matches) setMenuOpen(false);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return (
    <header
      className={cn(
        "site-header",
        (scrolled || menuOpen) && "is-scrolled",
        menuOpen && "is-menu-open",
      )}
    >
      <div className="site-header-inner">
        <Brand onClick={closeMenu} href={`${homePath}#home`} />

        <div className="flex items-center gap-2">
          <DesktopNav activeId={activeId} homePath={homePath} />
          <ModeToggle />
          <Button
            id="mobile-menu-trigger"
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <MobileNav open={menuOpen} activeId={activeId} onClose={closeMenu} homePath={homePath} />
      <ScrollProgress />
    </header>
  );
}
