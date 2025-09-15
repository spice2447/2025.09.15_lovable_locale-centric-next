import type { Dict } from "@/i18n/types";

interface FooterProps {
  dict: Dict;
}

export const Footer = ({ dict }: FooterProps) => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};