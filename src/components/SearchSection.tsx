import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

interface SearchSectionProps {
  linkVariables: { [key: string]: string };
}

const SearchSection = ({ linkVariables }: SearchSectionProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="px-4 py-8 md:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-300 z-10" />
            <Input
              type="text"
              placeholder="Find your next experience..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-effect border-purple-600/30 bg-purple-800/50 pl-12 pr-4 py-6 text-lg placeholder:text-muted-foreground focus:border-purple-500 focus:ring-purple-500 text-foreground"
            />
          </div>
          <Button
            size="lg"
            asChild
            className="bg-gradient-to-r from-purple-500 to-purple-400 px-8 py-6 text-lg font-semibold hover:from-purple-400 hover:to-purple-300 hover:scale-105 transition-all duration-300"
          >
            <a href={linkVariables.link11} target="_blank" rel="noopener noreferrer">
              Search
            </a>
          </Button>
        </div>
        
        <p className="mt-4 text-sm text-muted-foreground">
          Explore Your Favourite Nail Ideas
        </p>
      </div>
    </section>
  );
};

export default SearchSection;
