import { cn } from "@/shared";
import { ReactNode } from "react";

interface FixedLayoutProps {
  children: ReactNode;
  className?: string;
  top?: string | number;
}

export const FixedLayout = ({
  children,
  className = "",
  top = "0",
}: FixedLayoutProps) => {
  return (
    <div
      className={cn(
        "fixed inset-x-0 w-full h-full z-50",
        "animate-in fade-in duration-200 ease-in-out",
        className
      )}
      style={{ top }}
    >
      {children}
    </div>
  );
};
