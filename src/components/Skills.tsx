"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Globe, Briefcase, BarChart3, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skillCategories = [
    {
      icon: Brain,
      title: "AI & Development",
      color: "from-cyan-500 to-blue-500",
      skills: [
        "GPT-5 Prompt Engineering",
        "AI Agent Automation", 
        "Web & Mobile Development",
        "GitHub & Open Source",
        "Python Analytics"
      ]
    },
    {
      icon: Globe,
      title: "Web3 & Technology",
      color: "from-green-500 to-emerald-500",
      skills: [
        "Blockchain Ecosystems",
        "DeFi & Smart Contracts",
        "CRM & API Integrations",
        "Full-Stack Development"
      ]
    },
    {
      icon: Briefcase,
      title: "Business & Strategy",
      color: "from-purple-500 to-pink-500",
      skills: [
        "Strategic Planning",
        "Digital Transformation",
        "Sales & CRM",
        "Team Leadership"
      ]
    },
    {
      icon: BarChart3,
      title: "Trading & Analytics",
      color: "from-orange-500 to-red-500",
      skills: [
        "Order Flow Analysis",
        "VWAP & CVD Analysis",
        "Risk Management",
        "Trading Psychology"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
              Core Skills & Tools
            </h2>
            <Sparkles className="w-6 h-6 text-cyan-400" />
          </div>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit spanning AI development, Web3 technologies, business strategy, and trading analytics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={index}
                className={`group relative bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:border-gray-600 transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer ${
                  hoveredCard === index ? 'scale-105 shadow-2xl' : ''
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg"
                     style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                />
                <CardHeader className="relative">
                  <CardTitle className="flex items-center text-lg text-white group-hover:text-cyan-300 transition-colors">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} mr-3 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 relative">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="outline" 
                      className="w-full justify-start text-gray-300 border-gray-600 hover:border-cyan-500 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all duration-300 group-hover:translate-x-2"
                      style={{ transitionDelay: `${skillIndex * 100}ms` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
