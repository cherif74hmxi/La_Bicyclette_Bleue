import type { ReactNode } from "react";
import { Heart } from "./BicycleLogo";

interface ScriptTitleProps {
  children: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  showHeart?: boolean;
}

/** Large script (Great Vibes) section title, blue, with optional little heart underline. */
export function ScriptTitle({ children, as = "h2", className = "", showHeart = true }: ScriptTitleProps) {
  const Tag = as;
  return (
    <div className={`text-center ${className}`}>
      <Tag className="font-script text-[var(--blue-main)] text-5xl sm:text-6xl md:text-7xl leading-none">
        {children}
      </Tag>
      {showHeart && (
        <div className="mt-2 flex justify-center text-[var(--blue-main)]">
          <Heart className="h-3 w-3" />
        </div>
      )}
    </div>
  );
}

export function DottedDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`dotted-divider my-8 ${className}`}>
      <Heart className="h-3 w-3 text-[var(--blue-powder)]" />
    </div>
  );
}