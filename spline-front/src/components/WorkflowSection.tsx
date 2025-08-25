
import { Card, CardContent } from "@/components/ui/card";
import { Clapperboard, Layers, Image, Calendar } from "lucide-react";

const workflowSteps = [
  {
    icon: Layers,
    title: "Discovery & Strategy",
    description: "We start with understanding your vision, goals, and target audience to create a tailored video strategy.",
    step: "01"
  },
  {
    icon: Clapperboard,
    title: "Pre-Production Planning",
    description: "Detailed storyboarding, script development, and production planning to ensure smooth execution.",
    step: "02"
  },
  {
    icon: Image,
    title: "Professional Editing",
    description: "Our expert editors bring your footage to life with cutting-edge techniques and creative storytelling.",
    step: "03"
  },
  {
    icon: Calendar,
    title: "Review & Delivery",
    description: "Collaborative review process with revisions, followed by timely delivery in your preferred formats.",
    step: "04"
  }
];

const WorkflowSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-brand-light">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Proven 
            <span className="text-brand-blue"> Creative Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From initial concept to final delivery, our streamlined workflow ensures every project 
            meets the highest standards of quality and creativity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {workflowSteps.map((step, index) => (
            <Card 
              key={index}
              className="relative border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white group"
            >
              <CardContent className="p-8 text-center">
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {step.step}
                </div>
                
                {/* Icon */}
                <div className="mb-6 mt-4">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-brand-blue to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Process flow line */}
        <div className="hidden lg:block absolute left-0 right-0 top-1/2 transform -translate-y-1/2">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center relative">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex-1 h-0.5 bg-gradient-to-r from-brand-blue to-blue-400 mx-4" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
