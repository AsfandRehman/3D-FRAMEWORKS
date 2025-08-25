import React from 'react';
import { Award, Users, Zap, Target, Film, Star, Quote } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Film, value: '500+', label: 'Projects Completed' },
    { icon: Users, value: '200+', label: 'Happy Clients' },
    { icon: Award, value: '15+', label: 'Awards Won' },
    { icon: Star, value: '4.9', label: 'Client Rating' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Every frame matters. We craft each video with meticulous attention to detail.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Cutting-edge techniques and creative solutions for modern storytelling.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with our clients to bring their vision to life.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Delivering exceptional quality that exceeds expectations every time.'
    },
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Creative Director',
      experience: '10+ years',
      specialty: 'Narrative Storytelling'
    },
    {
      name: 'Mike Chen',
      role: 'Lead Editor',
      experience: '8+ years',
      specialty: 'Motion Graphics'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Color Specialist',
      experience: '6+ years',
      specialty: 'Color Grading'
    },
    {
      name: 'David Kim',
      role: 'Sound Designer',
      experience: '7+ years',
      specialty: 'Audio Production'
    },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 text-blue-400 mb-6">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">About VideoCraft</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Crafting Visual Stories{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Since 2015
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're a passionate team of video editors, motion graphics artists, and storytellers 
            dedicated to transforming your ideas into compelling visual narratives that captivate 
            and inspire audiences worldwide.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="stats-card p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">Our Story</h3>
            <p className="text-gray-300 leading-relaxed">
              Founded in 2015 by a group of film school graduates, VideoCraft began as a small 
              studio with a big vision: to democratize professional video editing and make 
              cinematic-quality content accessible to businesses of all sizes.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Today, we've grown into a full-service video production agency, working with 
              Fortune 500 companies, startups, and creative agencies to produce content 
              that drives results and tells meaningful stories.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Film className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">Professional Excellence</div>
                <div className="text-gray-400 text-sm">Award-winning team since 2015</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full h-80 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <Film className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <p className="text-gray-300 text-lg">Professional Video Editing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="stats-card p-6 rounded-xl text-center"
              >
                <value.icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-white mb-3">{value.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="stats-card p-6 rounded-xl text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-1">{member.name}</h4>
                <p className="text-blue-400 text-sm mb-2">{member.role}</p>
                <p className="text-gray-400 text-xs mb-1">{member.experience}</p>
                <p className="text-gray-500 text-xs">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="text-center">
          <div className="stats-card p-8 rounded-xl max-w-4xl mx-auto">
            <Quote className="w-12 h-12 text-blue-400 mx-auto mb-6" />
            <blockquote className="text-xl text-gray-300 mb-6 italic leading-relaxed">
              "VideoCraft transformed our brand's storytelling. Their attention to detail and 
              creative vision helped us increase engagement by 300% across all platforms."
            </blockquote>
            <div className="text-white font-semibold">Jennifer Walsh</div>
            <div className="text-gray-400 text-sm">Marketing Director, TechCorp</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;