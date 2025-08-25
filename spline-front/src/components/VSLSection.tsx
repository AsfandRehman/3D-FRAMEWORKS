
import { Play } from "lucide-react";

const VSLSection = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          See How We Transform Ideas Into 
          <span className="text-brand-blue"> Engaging Videos</span>
        </h2>
        
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Watch our process in action and discover why leading brands trust us with their video content.
        </p>
        
        {/* Video Placeholder */}
        <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
          <div className="aspect-video flex items-center justify-center">
            <div className="bg-brand-blue/20 backdrop-blur-sm rounded-full p-8 group-hover:bg-brand-blue/30 transition-all duration-300 transform group-hover:scale-110">
              <Play className="w-16 h-16 text-white fill-current" />
            </div>
          </div>
          
          {/* Video overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              <p className="text-lg font-semibold mb-2">Watch Our Process</p>
              <p className="text-sm opacity-80">3 minutes • Behind the scenes</p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            No commitment required
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            3-minute overview
          </span>
        </div>
      </div>
    </section>
  );
};

export default VSLSection;
