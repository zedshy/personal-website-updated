"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const experiences = [
    {
      company: "Educate2Trade",
      position: "Sales & Blockchain Analyst / Podcast Host",
      location: "Staines, UK",
      duration: "2024 – Present",
      status: "Current",
      color: "from-cyan-500 to-blue-500",
      achievements: [
        "Recruited and onboarded traders for the E2T trading floor, identifying talent and nurturing community growth",
        "Co-hosted a podcast with trader Chris Pollock to educate and engage the audience on trading, blockchain trends, and order flow methodologies",
        "Specialized in footprint chart analysis for BTCUSD and Web3-linked assets, bringing advanced insights to strategy meetings",
        "Supported lead generation, client strategy, and CRM tracking to enhance performance KPIs"
      ]
    },
    {
      company: "ro10x",
      position: "Founder",
      location: "London",
      duration: "2024 – Present",
      status: "Current",
      color: "from-green-500 to-emerald-500",
      achievements: [
        "Spearheaded blockchain consultancy for clients seeking digital transformation via Web3 integration",
        "Designed and executed innovative go-to-market strategies, resulting in successful product launches",
        "Built strategic partnerships and managed growth analytics"
      ]
    },
    {
      company: "Skybridge20 Ventures",
      position: "Moderator",
      location: "London",
      duration: "2022 – Present",
      status: "Current",
      color: "from-purple-500 to-pink-500",
      achievements: [
        "Ensured moderation compliance for blockchain communities and DeFi spaces",
        "Created user manuals and onboarding guides to streamline engagement",
        "Delivered feedback reports and drove improvement in team practices"
      ]
    },
    {
      company: "ArkFi",
      position: "Advisor",
      location: "Remote",
      duration: "2022 – 2024",
      status: "Completed",
      color: "from-orange-500 to-red-500",
      achievements: [
        "Consulted on project direction and growth, focusing on blockchain compliance and business alignment"
      ]
    },
    {
      company: "UTP",
      position: "Business Development Manager",
      location: "London",
      duration: "2019 – 2022",
      status: "Completed",
      color: "from-indigo-500 to-purple-500",
      achievements: [
        "Led client onboarding and retention, creating revenue-generating pipelines in financial services",
        "Drafted and implemented marketing campaigns aligned with department objectives",
        "Identified market gaps and advised senior stakeholders on diversification strategies"
      ]
    },
    {
      company: "VybeWire",
      position: "Founder",
      location: "London",
      duration: "2017 – Present",
      status: "Current",
      color: "from-teal-500 to-cyan-500",
      achievements: [
        "Launched a tech startup focused on digital engagement and analytics",
        "Oversaw marketing, operations, and infrastructure management"
      ]
    },
    {
      company: "Service Desk & Infrastructure Roles",
      position: "Various Positions",
      location: "Codestone, Timeless IMS, Spelthorne Council",
      duration: "2018 – 2024",
      status: "Completed",
      color: "from-gray-500 to-slate-500",
      achievements: [
        "Provided Tier 1 and Tier 2 support, infrastructure analysis, and system troubleshooting across public and private sectors",
        "Managed deployments, patches, and CRM integration with technical teams"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A journey through technology, finance, and innovation across multiple industries and roles.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className={`group relative bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:border-gray-600 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"
                   style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
              />
              
              <CardHeader className="relative">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${exp.color}`}>
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-white group-hover:text-cyan-300 transition-colors">
                          {exp.company}
                        </CardTitle>
                        <CardDescription className="text-gray-400 text-lg font-medium">
                          {exp.position}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    className={`w-fit mt-2 sm:mt-0 bg-gradient-to-r ${exp.color} text-white border-0`}
                  >
                    {exp.status}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="relative">
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <li 
                      key={achievementIndex}
                      className="flex items-start text-gray-300 group-hover:text-gray-200 transition-colors"
                    >
                      <span className={`w-2 h-2 bg-gradient-to-r ${exp.color} rounded-full mt-2 mr-3 flex-shrink-0 group-hover:scale-125 transition-transform`}></span>
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
