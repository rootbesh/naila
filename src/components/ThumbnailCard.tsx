import { Heart, MessageCircle, Eye } from "lucide-react";
import thumbnailPlaceholder from "@/assets/thumbnail-placeholder.jpg";

interface ThumbnailData {
  id: number;
  title: string;
  likes: string;
  comments: string;
  views: string;
  duration: string;
}

interface ThumbnailCardProps {
  thumbnail: ThumbnailData;
  linkVariables: { [key: string]: string };
}

const ThumbnailCard = ({ thumbnail, linkVariables }: ThumbnailCardProps) => {
  // Distribute link1-link10 across thumbnails
  const linkIndex = ((thumbnail.id - 1) % 10) + 1;
  const link = linkVariables[`link${linkIndex}`] || "#";

  // Get the image path based on thumbnail ID (img001.png to img100.png)
  const getImagePath = () => {
    try {
      const imageNumber = String(thumbnail.id).padStart(3, '0');
      return new URL(`/src/assets/img${imageNumber}.png`, import.meta.url).href;
    } catch {
      return thumbnailPlaceholder;
    }
  };

  return (
    <div className="group card-hover glass-effect rounded-xl overflow-hidden border border-purple-600/20">
      {/* Thumbnail Image */}
      <div className="relative aspect-[9/16] overflow-hidden">
        <a href={link} target="_blank" rel="noopener noreferrer">
          <img
            src={getImagePath()}
            alt={thumbnail.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = thumbnailPlaceholder;
            }}
          />
        </a>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block"
        >
          <h3 className="mb-3 text-sm font-semibold text-foreground line-clamp-2 hover:text-purple-300 transition-colors">
            {thumbnail.title}
          </h3>
        </a>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-purple-300 transition-colors"
          >
            <Heart className="h-3 w-3" />
            <span>{thumbnail.likes}</span>
          </a>
          
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-purple-300 transition-colors"
          >
            <MessageCircle className="h-3 w-3" />
            <span>{thumbnail.comments}</span>
          </a>
          
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-purple-300 transition-colors"
          >
            <Eye className="h-3 w-3" />
            <span>{thumbnail.views}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailCard;