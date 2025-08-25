
import { Film } from "lucide-react";

const FilmReel3D = () => {
  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Main film reel */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full shadow-2xl animate-rotate-slow">
        {/* Film holes around the edge */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-gray-700 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-110px)`,
            }}
          />
        ))}
        
        {/* Center hub */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-600 rounded-full shadow-inner flex items-center justify-center">
          <Film className="w-8 h-8 text-white" />
        </div>
        
        {/* Film strip sections */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-8 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-sm"
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-80px)`,
            }}
          />
        ))}
      </div>
      
      {/* Floating particles */}
      <div className="absolute -top-4 -left-4 w-2 h-2 bg-brand-blue rounded-full animate-float" />
      <div className="absolute -top-8 right-8 w-3 h-3 bg-blue-400 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-4 -right-4 w-2 h-2 bg-brand-blue rounded-full animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-8 -left-8 w-3 h-3 bg-blue-400 rounded-full animate-float" style={{ animationDelay: '3s' }} />
    </div>
  );
};

export default FilmReel3D;
