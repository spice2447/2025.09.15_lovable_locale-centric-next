import { cn } from "@/lib/utils";

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface TOCProps {
  items: TOCItem[];
  activeId?: string;
  className?: string;
}

export const TOC = ({ items, activeId, className }: TOCProps) => {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={cn("space-y-1", className)}>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => handleClick(item.id)}
          className={cn(
            "block w-full text-left text-sm transition-colors hover:text-foreground",
            item.level === 1 && "font-medium",
            item.level === 2 && "ml-4",
            item.level === 3 && "ml-8",
            activeId === item.id ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {item.title}
        </button>
      ))}
    </nav>
  );
};