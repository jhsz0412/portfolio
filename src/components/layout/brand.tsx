import { asset } from "@/lib/asset";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type BrandProps = {
  className?: string;
  onClick?: () => void;
  href?: string;
};

export function Brand({ className, onClick, href = "#home" }: BrandProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn("brand group", className)}
      aria-label={`${profile.name} — back to top`}
    >
      <span className="brand-mark">
        <img
          src={asset("/Logo.png")}
          alt=""
          width={50}
          height={50}
          className="size-full object-cover"
        />
      </span>
      {/* <span className="brand-text">
        <span className="brand-name">{profile.name}</span>
        <span className="brand-role">{profile.shortRole}</span>
      </span> */}
    </a>
  );
}
