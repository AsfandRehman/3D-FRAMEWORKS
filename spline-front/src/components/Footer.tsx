
import { Film, Calendar, Users, Image } from "lucide-react";
import logo from "@/components/ui/Artboard 3.jpg"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
                <img src={logo} className="w-10 h-12 text-white" />
              </div>
              <span className="text-2xl font-bold">Prime Lab Studios</span>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              We specialize in creating compelling video content that drives engagement and delivers results. 
              From concept to completion, we're your creative partners in storytelling.
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-brand-blue rounded-lg flex items-center justify-center transition-colors duration-300">
                <span className="font-bold">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-brand-blue rounded-lg flex items-center justify-center transition-colors duration-300">
                <span className="font-bold">T</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-brand-blue rounded-lg flex items-center justify-center transition-colors duration-300">
                <span className="font-bold">in</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-brand-blue rounded-lg flex items-center justify-center transition-colors duration-300">
                <span className="font-bold">IG</span>
              </a>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Video Editing</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Motion Graphics</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Color Grading</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Sound Design</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Video Marketing</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">About Us</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Portfolio</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Case Studies</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Blog</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors duration-300">Contact</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Prime Lab Studios. All rights reserved.
          </p>
          
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-brand-blue transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-brand-blue transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
