import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  linkVariables: { [key: string]: string };
}

const Header = ({ linkVariables }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: linkVariables.link11 },
    { label: "Live Chat", href: linkVariables.link11 },
    { label: "Meet Now", href: linkVariables.link11 },
    { label: "Join Pro Membership", href: linkVariables.link11 },
  ];

  return (
    <header className="glass-effect border-b border-purple-600/20 px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a
          href={linkVariables.link11}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-2xl font-bold md:text-3xl transition-all duration-300 hover:scale-105"
        >
          Naila
        </a>

        {/* Desktop Navigation Menu */}
        <nav className="hidden space-x-1 md:flex">
          {menuItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              asChild
              className="text-foreground/80 hover:text-foreground hover:bg-purple-700/50"
            >
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            </Button>
          ))}
        </nav>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-foreground/80 hover:text-foreground hover:bg-purple-700/50"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="glass-effect border-purple-600/20 bg-purple-900/95">
            <nav className="flex flex-col space-y-4 mt-8">
              {menuItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="lg"
                  asChild
                  className="justify-start text-foreground/80 hover:text-foreground hover:bg-purple-700/50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </Button>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;