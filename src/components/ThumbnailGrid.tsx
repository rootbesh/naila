import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import ThumbnailCard from "./ThumbnailCard";

interface ThumbnailData {
  id: number;
  title: string;
  likes: string;
  comments: string;
  views: string;
  duration: string;
}

interface ThumbnailGridProps {
  linkVariables: { [key: string]: string };
}

const ThumbnailGrid = ({ linkVariables }: ThumbnailGridProps) => {
  const [displayedThumbnails, setDisplayedThumbnails] = useState<ThumbnailData[]>([]);
  const [visibleCount, setVisibleCount] = useState(10);

  // Generate thumbnail data
  const generateThumbnails = (): ThumbnailData[] => {
    const titles = [
      "Cosmic Journey", "Digital Pulse", "Future Echoes", "Neon Dreams", 
      "Cyber Realm", "Astral Drift", "Neural Network", "Quantum Flow",
      "Mystic Portal", "Tech Fusion", "Stellar Waves", "Virtual Reality",
      "Data Stream", "Holographic", "Synth Wave", "Matrix Code",
      "Pixel Storm", "Binary Light", "Electric Soul", "Space Odyssey"
    ];

    const thumbnails: ThumbnailData[] = [];
    
    for (let i = 1; i <= 100; i++) {
      thumbnails.push({
        id: i,
        title: titles[(i - 1) % titles.length] || `Experience ${i}`,
        likes: `${Math.floor(Math.random() * 500) + 100}K`,
        comments: `${Math.floor(Math.random() * 100) + 10}`,
        views: `${Math.floor(Math.random() * 1000) + 100}K`,
        duration: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
      });
    }

    return thumbnails;
  };

  // Shuffle array function
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Initialize and shuffle thumbnails on component mount
  useEffect(() => {
    const thumbnails = generateThumbnails();
    const shuffledThumbnails = shuffleArray(thumbnails);
    setDisplayedThumbnails(shuffledThumbnails);
  }, []);

  const handleSeeMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, 100));
  };

  const visibleThumbnails = displayedThumbnails.slice(0, visibleCount);

  return (
    <section className="px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 animate-fade-in">
          {visibleThumbnails.map((thumbnail) => (
            <ThumbnailCard
              key={thumbnail.id}
              thumbnail={thumbnail}
              linkVariables={linkVariables}
            />
          ))}
        </div>

        {/* See More Button */}
        {visibleCount < 100 && (
          <div className="mt-12 text-center">
            <Button
              onClick={handleSeeMore}
              size="lg"
              variant="outline"
              className="border-purple-600/50 bg-purple-800/30 text-foreground hover:bg-purple-700/50 hover:border-purple-500 px-8 py-6 text-lg"
            >
              See More
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ThumbnailGrid;