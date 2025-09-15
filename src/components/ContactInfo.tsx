"use client";

import { MapPin, Phone, Mail, Linkedin, Github } from "lucide-react";
import { useState } from "react";

export default function ContactInfo() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const contactItems = [
    {
      icon: MapPin,
      text: "Staines-upon-Thames, UK",
      color: "from-cyan-500 to-blue-500",
      hoverColor: "from-cyan-400 to-blue-400"
    },
    {
      icon: Phone,
      text: "07951466571",
      color: "from-purple-500 to-pink-500",
      hoverColor: "from-purple-400 to-pink-400"
    },
    {
      icon: Mail,
      text: "zedshy@gmail.com",
      color: "from-green-500 to-emerald-500",
      hoverColor: "from-green-400 to-emerald-400"
    },
    {
      icon: Linkedin,
      text: "LinkedIn Profile",
      color: "from-blue-500 to-indigo-500",
      hoverColor: "from-blue-400 to-indigo-400",
      href: "https://linkedin.com/in/zeshaan-qureshi-5839aa"
    }
  ];

  return (
    <section className="py-12 bg-gray-800/50 backdrop-blur-sm border-y border-gray-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`group relative p-6 bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-gray-600 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl ${
                  hoveredCard === index ? 'shadow-2xl scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => item.href && window.open(item.href, '_blank')}
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl"
                     style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                />
                <div className="relative flex items-center space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${item.color} group-hover:${item.hoverColor} transition-all duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                    {item.text}
                  </span>
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
