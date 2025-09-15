"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { motion } from "framer-motion";

interface DownloadCVProps {
  className?: string;
  children?: React.ReactNode;
}

export default function DownloadCV({ className = "", children }: DownloadCVProps) {
  const handleDownload = () => {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      // Open the CV HTML page in a new tab for printing to PDF
      const link = document.createElement('a');
      link.href = '/Zeshaan_Qureshi_CV.html';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show a helpful message
      setTimeout(() => {
        alert('CV opened in new tab! Use Ctrl+P (or Cmd+P on Mac) to print and save as PDF. Make sure to select "Save as PDF" as destination and uncheck "Headers and footers" for best results.');
      }, 500);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button 
        onClick={handleDownload}
        className={`bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0 transition-all group ${className}`}
      >
        <Download className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
        {children || "Download CV"}
      </Button>
    </motion.div>
  );
}
