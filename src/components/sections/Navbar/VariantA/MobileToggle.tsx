import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const MobileToggle = ({ isOpen, onToggle }: MobileToggleProps) => {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="md:hidden"
      onClick={onToggle}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <div className="flex flex-col space-y-1">
        <span
          className={cn(
            "block h-0.5 w-5 bg-current transition-transform",
            isOpen && "rotate-45 translate-y-1.5"
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-5 bg-current transition-opacity",
            isOpen && "opacity-0"
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-5 bg-current transition-transform",
            isOpen && "-rotate-45 -translate-y-1.5"
          )}
        />
      </div>
    </Button>
  );
};