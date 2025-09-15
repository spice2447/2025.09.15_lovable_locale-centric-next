import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
        <span className="text-primary-foreground font-bold text-lg">L</span>
      </div>
      <span className="font-bold text-xl text-foreground">Logo</span>
    </div>
  );
};