import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { useState } from "react";

interface FooterProps {
  linkVariables: { [key: string]: string };
}

const Footer = ({ linkVariables }: FooterProps) => {
  const [email, setEmail] = useState("");

  const footerLinks = [
    { label: "About Us", href: linkVariables.link11 },
    { label: "Careers", href: linkVariables.link11 },
    { label: "Press", href: linkVariables.link11 },
    { label: "Contact", href: linkVariables.link11 },
    { label: "Terms", href: linkVariables.link11 },
    { label: "Privacy", href: linkVariables.link11 },
  ];

  return (
    <footer className="border-t border-purple-600/20 bg-gradient-to-r from-purple-900/80 to-purple-800/80 px-4 py-12 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Newsletter Section */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-foreground">Stay Connected</h3>
            <p className="mb-6 text-sm text-muted-foreground">
              Get the latest updates and exclusive content delivered to your inbox.
            </p>
            
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10 pointer-events-none" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-effect border-purple-600/30 bg-purple-800/50 pl-10 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>
              <Button
                asChild
                className="bg-gradient-to-r from-purple-500 to-purple-400 hover:from-purple-400 hover:to-purple-300 font-semibold transition-all duration-300 hover:scale-105"
              >
                <a href={linkVariables.link11} target="_blank" rel="noopener noreferrer">
                  Subscribe
                </a>
              </Button>
            </div>
          </div>

          {/* Links Section */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-foreground">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-purple-300 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-purple-600/20 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Naila. All rights reserved. Crafted with passion for the future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
