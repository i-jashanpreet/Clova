import { GarmentItem } from '../../store';
import { Jacket, Dress, Jeans, Tshirt, Scarf, Sneaker } from './Garments';
import { cn } from '../../lib/utils';

interface GarmentArtProps {
  item: GarmentItem;
  className?: string;
  fill?: string;
}

export const GarmentArt = ({ item, className, fill }: GarmentArtProps) => {
  // If the item has a photo, show the photo instead of the art
  if (item.photoUrl) {
    return (
      <div className={cn("relative w-full h-full overflow-hidden rounded-xl", className)}>
        <img 
          src={item.photoUrl} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>
    );
  }

  // Map subcategory to illustration component
  let ArtComponent = Tshirt; // Default
  const sub = item.subcategory.toLowerCase();
  
  if (sub.includes('jacket') || sub.includes('sweater')) ArtComponent = Jacket;
  else if (sub.includes('dress') || sub.includes('kurta') || sub.includes('ethnic')) ArtComponent = Dress;
  else if (sub.includes('jean') || sub.includes('pant')) ArtComponent = Jeans;
  else if (sub.includes('scarf') || sub.includes('bag')) ArtComponent = Scarf;
  else if (sub.includes('sneaker') || sub.includes('boot') || sub.includes('shoe')) ArtComponent = Sneaker;
  
  // Use provided fill, item color, or a fallback
  const garmentFill = fill || item.colorHex || '#16382B';
  
  // Generate a background pattern based on item ID
  const numId = parseInt(item.id.replace(/\D/g, '')) || 0;
  const patterns = ['dots', 'stripes', 'leaves', 'solid'];
  const patternType = patterns[numId % patterns.length];
  
  const bgStyle = {
    backgroundColor: `${garmentFill}15`,
  };

  return (
    <div 
      className={cn("relative w-full h-full flex items-center justify-center overflow-hidden rounded-xl group-hover:bg-opacity-80 transition-colors", className)}
      style={bgStyle}
    >
      {/* Pattern Overlay */}
      {patternType === 'dots' && (
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '10px 10px', color: garmentFill }}></div>
      )}
      {patternType === 'stripes' && (
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, currentColor 5px, currentColor 10px)', color: garmentFill }}></div>
      )}
      {patternType === 'leaves' && (
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 10px 10px, currentColor 2px, transparent 0)', backgroundSize: '20px 20px', color: garmentFill }}></div>
      )}

      {/* Main Illustration */}
      <ArtComponent 
        fill={garmentFill} 
        className="w-[60%] h-[60%] object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-md z-10" 
      />
      
      {/* Soft shadow under garment */}
      <div className="absolute bottom-[10%] w-[40%] h-[5%] bg-forest/10 blur-md rounded-[100%] transition-transform duration-500 group-hover:scale-90"></div>
    </div>
  );
};
