
import { Button } from "@/components/ui/button";
import FilmReel3D from "./FilmReel3D";
import { Film, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br mt-2 from-white via-brand-light to-white flex items-center justify-center px-4 py-20">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <div className="space-y-8 animate-fade-in-up">
            
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Transform Your
              <span className="block text-brand-blue">Vision Into</span>
              <span className="block bg-gradient-to-r from-brand-blue to-blue-600 bg-clip-text text-transparent">
                Cinematic Reality
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              We craft compelling video narratives that captivate audiences and drive results. 
              From concept to final cut, we bring your story to life with professional precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-brand-blue hover:bg-blue-600 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Your Project
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                View Our Work
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-blue">500+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-blue">98%</div>
                <div className="text-gray-600">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-blue">24h</div>
                <div className="text-gray-600">Average Turnaround</div>
              </div>
            </div>
          </div>
          
          {/* 3D Film Reel */}
          <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <FilmReel3D />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
