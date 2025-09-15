import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, Linkedin, Github, ArrowLeft, Home } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Link href="/">
              <Button 
                variant="outline" 
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-cyan-500 hover:text-cyan-300 transition-all bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent mb-4">
            Let's Work Together
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? Need consultation on AI, Web3, or trading strategies? 
            I'd love to hear from you and discuss how we can collaborate.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-gray-800/80 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Get In Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 group">
                    <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-gray-300">Email</p>
                      <a 
                        href="mailto:zedshy@gmail.com" 
                        className="text-cyan-400 hover:text-cyan-300 transition-colors hover:underline"
                      >
                        zedshy@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 group">
                    <Phone className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-gray-300">Phone</p>
                      <a 
                        href="tel:07951466571" 
                        className="text-cyan-400 hover:text-cyan-300 transition-colors hover:underline"
                      >
                        07951466571
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    <div>
                      <p className="text-gray-300">Location</p>
                      <p className="text-gray-400">Staines-upon-Thames, UK</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/80 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Follow Me</h3>
                <div className="space-y-3">
                  <a 
                    href="https://www.linkedin.com/in/zeshaan-qureshi-5839aa" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-300 hover:text-cyan-400 transition-colors group"
                  >
                    <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>LinkedIn Profile</span>
                  </a>
                  
                  <a 
                    href="https://github.com/zedshy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-300 hover:text-cyan-400 transition-colors group"
                  >
                    <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>GitHub Profile</span>
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/80 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Response Time</h3>
                <p className="text-gray-400 text-sm">
                  I typically respond to emails within 24 hours. For urgent matters, 
                  feel free to call or text me directly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
