import { Link } from 'react-router-dom';
import SmoothImage from './SmoothImage';

interface CategoryTileProps {
  id: string;
  name: string;
  image: string;
  priority?: boolean;
}

export default function CategoryTile({ id, name, image, priority = false }: CategoryTileProps) {
  const isVideo = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  return (
    <Link to={`/products?category=${id}`} aria-label={name} className="group relative block w-full aspect-[3/4] overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
      {isVideo(image) ? (
        <video 
          src={image} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : priority ? (
        <img 
          src={image} 
          alt={name} 
          width={400}
          height={533}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 320px, 400px"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <SmoothImage 
          src={image} 
          alt={name} 
          width={400}
          height={533}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 320px, 400px"
          decoding="async"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-carbon/10 transition-opacity duration-300 group-hover:bg-carbon/20" />
      <div className="absolute inset-0 flex items-center justify-center">
        <h2 className="text-paper text-heading-lg font-sans tracking-heading-lg">{name}</h2>
      </div>
    </Link>
  );
}
