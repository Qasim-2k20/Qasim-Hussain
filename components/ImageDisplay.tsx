
import React, { useState } from 'react';
import { GeneratedImage } from '../types';

interface ImageDisplayProps {
  image: GeneratedImage;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ image }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `storybook-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="bg-white rounded-3xl overflow-hidden custom-shadow group transition-all hover:translate-y-[-4px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={image.url} 
          alt={image.prompt} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            onClick={handleDownload}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-colors"
            title="Download Image"
          >
            <i className="fas fa-download"></i>
          </button>
          <button 
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-blue-500 hover:text-white transition-colors"
            title="Add to Story"
          >
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <p className="text-gray-600 text-sm line-clamp-3 italic leading-relaxed">
          "{image.prompt}"
        </p>
        <div className="mt-4 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
          <span>{new Date(image.timestamp).toLocaleDateString()}</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded">ID: {image.id.slice(-6)}</span>
        </div>
      </div>
    </div>
  );
};

export default ImageDisplay;
