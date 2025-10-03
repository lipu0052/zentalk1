import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  Headphones, 
  Bluetooth, 
  VolumeX, 
  Heart,
  Star,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Menu,
  Search,
  Play,
  ChevronDown,
  Zap,
  Shield,
  Wifi
} from 'lucide-react';

import {
  heroData,
  navigationItems,
  features,
  testimonials,
  specifications,
  companyInfo,
  contactInfo
} from '../mock';

const ZenTalkHomepage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getIcon = (iconName) => {
    const icons = {
      headphones: Headphones,
      bluetooth: Bluetooth,
      'volume-x': VolumeX,
      heart: Heart
    };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="w-8 h-8" /> : <Headphones className="w-8 h-8" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200/50' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_c6f47657-070c-416e-9690-125d6bfffd14/artifacts/xzczfnek_Image_fx%20%286%29%20%283%29.png" 
                  alt="ZenTalk Logo" 
                  className="w-8 h-8 lg:w-10 lg:h-10 object-contain"
                />
              </div>
              <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ZenTalk
              </span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-slate-700 hover:text-indigo-600 font-medium transition-colors duration-200 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-slate-600 cursor-pointer hover:text-indigo-600 transition-colors" />
              <Menu className="w-6 h-6 text-slate-600 cursor-pointer md:hidden" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-indigo-300/10 to-purple-300/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-slate-800 via-indigo-800 to-purple-800 bg-clip-text text-transparent">
              {heroData.title}
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-600 mb-4 font-light">
              {heroData.tagline}
            </p>
            <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto mb-12 leading-relaxed">
              {heroData.description}
            </p>
          </div>

          {/* Hero Product Image */}
          <div className="relative mb-12">
            <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] mx-auto">
              {/* Floating rings */}
              <div className="absolute inset-0 rounded-full border-2 border-indigo-200/50 animate-spin" style={{animationDuration: '20s'}}></div>
              <div className="absolute inset-4 rounded-full border-2 border-purple-200/50 animate-spin" style={{animationDuration: '15s', animationDirection: 'reverse'}}></div>
              <div className="absolute inset-8 rounded-full border-2 border-blue-200/50 animate-spin" style={{animationDuration: '10s'}}></div>
              
              {/* Product Image */}
              <div className="absolute inset-12 flex items-center justify-center">
                <img
                  src={heroData.heroImage}
                  alt="ZenTalk Headphones"
                  className="w-full h-full object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <Play className="w-5 h-5 mr-2" />
              {heroData.ctaText}
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-slate-400" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              Premium Features
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover what makes ZenTalk headphones the perfect choice for audiophiles and casual listeners alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <Card key={feature.id} className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-gradient-to-br from-white to-slate-50">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                      {getIcon(feature.icon)}
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-slate-800">{feature.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-slate-600 text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="relative h-48 rounded-xl overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section id="specs" className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              Technical Specifications
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Engineered for perfection with cutting-edge technology and premium components.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto space-y-4">
            <AccordionItem value="audio" className="bg-white rounded-2xl shadow-lg border-0">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-indigo-600" />
                  </div>
                  <span className="text-xl font-semibold text-slate-800">Audio Performance</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Drivers</h4>
                    <p className="text-slate-600">{specifications.audio.drivers}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Frequency Response</h4>
                    <p className="text-slate-600">{specifications.audio.frequency}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Impedance</h4>
                    <p className="text-slate-600">{specifications.audio.impedance}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Sensitivity</h4>
                    <p className="text-slate-600">{specifications.audio.sensitivity}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="connectivity" className="bg-white rounded-2xl shadow-lg border-0">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center">
                    <Wifi className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-xl font-semibold text-slate-800">Connectivity</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Bluetooth</h4>
                    <p className="text-slate-600">{specifications.connectivity.bluetooth}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Range</h4>
                    <p className="text-slate-600">{specifications.connectivity.range}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Audio Codecs</h4>
                    <p className="text-slate-600">{specifications.connectivity.codecs}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Wired Connection</h4>
                    <p className="text-slate-600">{specifications.connectivity.wired}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="battery" className="bg-white rounded-2xl shadow-lg border-0">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-xl font-semibold text-slate-800">Battery Life</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Playback Time</h4>
                    <p className="text-slate-600">{specifications.battery.playTime}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Charging Time</h4>
                    <p className="text-slate-600">{specifications.battery.chargingTime}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Quick Charge</h4>
                    <p className="text-slate-600">{specifications.battery.quickCharge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Charging Port</h4>
                    <p className="text-slate-600">{specifications.battery.chargingPort}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="design" className="bg-white rounded-2xl shadow-lg border-0">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-xl font-semibold text-slate-800">Design & Build</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Weight</h4>
                    <p className="text-slate-600">{specifications.design.weight}</p>
                  </div>
                  <div>
                    <h4 className="font-semibound text-slate-700 mb-2">Materials</h4>
                    <p className="text-slate-600">{specifications.design.materials}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Available Colors</h4>
                    <p className="text-slate-600">{specifications.design.colors}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Foldable</h4>
                    <p className="text-slate-600">{specifications.design.foldable}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              What Our Customers Say
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Join thousands of satisfied customers who have found their audio zen with ZenTalk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-gradient-to-br from-white to-slate-50">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-slate-600 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-slate-800">{testimonial.name}</h4>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              About ZenTalk
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              {companyInfo.mission}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Our Vision</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {companyInfo.vision}
              </p>
              
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Our Values</h3>
              <div className="grid grid-cols-2 gap-4">
                {companyInfo.values.map((value, index) => (
                  <Badge key={index} variant="secondary" className="p-3 text-sm font-medium bg-white border border-slate-200 text-slate-700">
                    {value}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Leadership Team</h3>
                <div className="space-y-6">
                  {companyInfo.team.map((member, index) => (
                    <div key={index} className="border-b border-slate-100 last:border-b-0 pb-4 last:pb-0">
                      <h4 className="font-semibold text-slate-800">{member.name}</h4>
                      <p className="text-sm text-indigo-600 mb-2">{member.role}</p>
                      <p className="text-sm text-slate-600">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Have questions about ZenTalk? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-8 shadow-lg border-0 bg-gradient-to-br from-white to-slate-50">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Email Us</h3>
              <p className="text-slate-600 mb-4">{contactInfo.email}</p>
              <p className="text-sm text-slate-500">{contactInfo.support.email}</p>
            </Card>

            <Card className="text-center p-8 shadow-lg border-0 bg-gradient-to-br from-white to-slate-50">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Call Us</h3>
              <p className="text-slate-600 mb-4">{contactInfo.phone}</p>
              <p className="text-sm text-slate-500">{contactInfo.support.hours}</p>
            </Card>

            <Card className="text-center p-8 shadow-lg border-0 bg-gradient-to-br from-white to-slate-50">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Visit Us</h3>
              <p className="text-slate-600">{contactInfo.address}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_c6f47657-070c-416e-9690-125d6bfffd14/artifacts/xzczfnek_Image_fx%20%286%29%20%283%29.png" 
                    alt="ZenTalk Logo" 
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <span className="text-2xl font-bold">ZenTalk</span>
              </div>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Find Your Audio Zen with premium headphones designed for the ultimate listening experience.
              </p>
              <div className="flex space-x-4">
                <Twitter className="w-6 h-6 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-6 h-6 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                <Facebook className="w-6 h-6 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                <Youtube className="w-6 h-6 text-slate-400 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Products</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Support</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Warranty</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Shipping</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-slate-700" />
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2024 ZenTalk. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ZenTalkHomepage;