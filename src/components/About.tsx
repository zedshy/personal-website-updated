"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Target, Users } from "lucide-react";
import { useState, useEffect } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const highlights = [
    {
      icon: Award,
      title: "5+ Years Experience",
      description: "At the intersection of technology, finance, AI, and Web3",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Target,
      title: "AI Innovation",
      description: "Publishing open-source projects and using GPT-5 with Cursor",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: "Community Building",
      description: "Podcast hosting and trader community growth",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: GraduationCap,
      title: "Continuous Learning",
      description: "Advancing in generative AI and digital asset creation",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Forward-thinking Business & IT Consultant with expertise spanning multiple cutting-edge domains
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Professional Summary */}
          <Card className="group relative bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:border-gray-600 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            <CardHeader className="relative">
              <CardTitle className="text-2xl text-white group-hover:text-cyan-300 transition-colors flex items-center">
                <Award className="w-6 h-6 mr-3 text-cyan-400" />
                Professional Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <p className="text-gray-300 leading-relaxed text-lg">
                Forward-thinking Business & IT Consultant with 5+ years of experience at the intersection of 
                technology, finance, AI, and Web3. I specialize in building intelligent, scalable solutions that 
                bridge business strategy with emerging technologies.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Recently, I have made significant progress in AI development, publishing open-source projects on 
                GitHub, and using GPT-5 with Cursor to design and build web and mobile applications. I am also 
                advancing in generative AI image prompting (MidJourney, Nano Banana) to create impactful digital 
                assets that support branding, education, and trading ecosystems.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Currently active in the fintech and blockchain sectors, I combine sales expertise, order-flow 
                trading analytics, and AI innovation to drive growth, enhance decision-making, and unlock new opportunities.
              </p>
            </CardContent>
          </Card>

          {/* Key Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Card 
                  key={index}
                  className={`group relative bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:border-gray-600 transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg"
                       style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                  />
                  <CardContent className="relative p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${highlight.color} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                          {highlight.title}
                        </h3>
                        <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-16">
          <Card className="group relative bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:border-gray-600 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            <CardHeader className="relative">
              <CardTitle className="text-2xl text-white group-hover:text-cyan-300 transition-colors flex items-center">
                <GraduationCap className="w-6 h-6 mr-3 text-cyan-400" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    Middlesex University – BA International Business
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    London, UK | 2012 – 2013
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
