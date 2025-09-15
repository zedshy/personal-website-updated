"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Mail, 
  Brain,
  Globe,
  TrendingUp,
  Code,
  Sparkles
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  if (!mounted) {
    return (
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="inline-block">
                  <Badge className="mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0">
                    <Brain className="w-4 h-4 mr-2" />
                    AI & Web3 Expert
                  </Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-cyan-100 to-blue-100 bg-clip-text text-transparent leading-tight">
                  Business & IT Consultant
                </h1>
                <h2 className="text-xl sm:text-2xl text-gray-300 font-medium">
                  Web3 & AI Strategist | Sales & Trading Specialist
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
                  Forward-thinking consultant with 5+ years at the intersection of technology, 
                  finance, AI, and Web3. Building intelligent, scalable solutions that bridge 
                  business strategy with emerging technologies.
                </p>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="relative w-80 h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center border border-gray-700">
                  <Avatar className="w-72 h-72 ring-4 ring-cyan-500/20">
                    <AvatarImage src="/images/profile.jpg" alt="Zeshaan Qureshi" className="object-cover" />
                    <AvatarFallback className="text-4xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                      ZQ
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          className="absolute w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.1,
            y: mousePosition.y * 0.1,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.05,
            y: mousePosition.y * 0.05,
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full blur-2xl"
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div 
                className="inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
              >
                <Badge className="mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0 hover:scale-105 transition-transform">
                  <Brain className="w-4 h-4 mr-2" />
                  AI & Web3 Expert
                </Badge>
              </motion.div>
              
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-cyan-100 to-blue-100 bg-clip-text text-transparent leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Business & IT Consultant
              </motion.h1>
              
              <motion.h2 
                className="text-xl sm:text-2xl text-gray-300 font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Web3 & AI Strategist | Sales & Trading Specialist
              </motion.h2>
              
              <motion.p 
                className="text-lg text-gray-400 leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Forward-thinking consultant with 5+ years at the intersection of technology, 
                finance, AI, and Web3. Building intelligent, scalable solutions that bridge 
                business strategy with emerging technologies.
              </motion.p>
            </motion.div>
            
            <motion.div 
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              {[
                { icon: Brain, label: "AI Development", colorClass: "border-cyan-500/50 text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-400/70" },
                { icon: Globe, label: "Web3 & Blockchain", colorClass: "border-purple-500/50 text-purple-200 hover:bg-purple-500/20 hover:border-purple-400/70" },
                { icon: TrendingUp, label: "Trading Analytics", colorClass: "border-green-500/50 text-green-200 hover:bg-green-500/20 hover:border-green-400/70" },
                { icon: Code, label: "Full-Stack Development", colorClass: "border-orange-500/50 text-orange-200 hover:bg-orange-500/20 hover:border-orange-400/70" }
              ].map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Badge 
                      className={`px-4 py-2 text-sm bg-gray-700/90 border ${skill.colorClass} transition-all cursor-pointer backdrop-blur-sm shadow-lg`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {skill.label}
                    </Badge>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div 
              className="flex justify-center sm:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg" 
                  className="bg-gray-700/90 border border-cyan-500/60 text-cyan-100 hover:bg-cyan-500/30 hover:border-cyan-400/80 hover:text-white transition-all backdrop-blur-sm px-8 py-3 shadow-lg font-medium"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.location.href = '/contact';
                    }
                  }}
                >
                  <Mail className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Get In Touch
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="relative w-80 h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center border border-gray-700 group-hover:border-cyan-500/50 transition-all"
                whileHover={{ rotate: 2 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Avatar className="w-72 h-72 ring-4 ring-cyan-500/20 group-hover:ring-cyan-500/40 transition-all">
                    <AvatarImage src="/images/profile.jpg" alt="Zeshaan Qureshi" className="object-cover" />
                    <AvatarFallback className="text-4xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                      ZQ
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
                animate={{
                  scale: [1, 0.8, 1],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
