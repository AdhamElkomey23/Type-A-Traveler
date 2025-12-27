import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Shield, Clock, MapPin, Calendar, Users, CheckCircle, Phone, Compass, BookOpen, Quote, Search, Sparkles, Plane, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Assets - Destinations
import heroImage from "@assets/generated_images/luxury_maldives_overwater_villa.png";
import destNYC from "@assets/generated_images/luxury_new_york_city_skyline.png";
import destParis from "@assets/generated_images/luxury_paris_street_cafe.png";
import destSantorini from "@assets/generated_images/luxury_santorini_greece_view.png";
import destMaldives from "@assets/generated_images/luxury_maldives_overwater_villa.png";

// Assets - Tours
import tourMediterranean from "@assets/generated_images/luxury_mediterranean_yacht_cruise.png";
import tourAsia from "@assets/generated_images/luxury_asian_tropical_resort.png";
import tourAfrica from "@assets/generated_images/luxury_african_safari_experience.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen md:h-screen md:min-h-[700px] flex items-center justify-center overflow-hidden pt-32 md:pt-0">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Luxury Resort" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 bg-gradient-to-b from-black/50 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-medium tracking-wider mb-4 md:mb-6"
          >
            VIRTUOSO CERTIFIED TRAVEL ADVISOR
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-3 md:mb-6 leading-tight"
          >
            Luxury Travel & <br />
            <span className="italic text-accent">Wellness Experiences</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-sm md:text-lg lg:text-xl text-white/90 max-w-2xl mx-auto mb-6 md:mb-10 font-light px-2"
          >
            I'm Taylor, your Virtuoso Certified Travel Advisor. 
            I create luxury travel experiences with a focus on wellness and fitness adventures.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-4xl mx-auto bg-white rounded-lg p-2 md:p-3 shadow-2xl flex flex-col md:flex-row gap-2"
          >
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Where to?" className="pl-10 border-transparent bg-muted/30 focus-visible:ring-0 focus-visible:bg-muted/50 h-12" />
              </div>
              <div className="relative">
                 <Select>
                  <SelectTrigger className="w-full border-transparent bg-muted/30 focus:ring-0 h-12">
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Date" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="august">August 2025</SelectItem>
                    <SelectItem value="september">September 2025</SelectItem>
                    <SelectItem value="october">October 2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
               <div className="relative">
                 <Select>
                  <SelectTrigger className="w-full border-transparent bg-muted/30 focus:ring-0 h-12">
                    <div className="flex items-center text-muted-foreground">
                      <Users className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Travelers" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Person</SelectItem>
                    <SelectItem value="2">2 People</SelectItem>
                    <SelectItem value="family">Family (3+)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button size="lg" className="h-12 px-8 bg-primary hover:bg-primary/90 text-white font-medium">
              Plan Your Wellness Journey
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-white to-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { icon: Shield, title: "Virtuoso Certified", desc: "Exclusive access to luxury hotels, resorts, and experiences not available to the general public." },
              { icon: Star, title: "Wellness Focus", desc: "Specialized in fitness retreats, spa experiences, and rejuvenating wellness journeys." },
              { icon: Clock, title: "Personal Service", desc: "Direct access to your personal travel advisor for dedicated, one-on-one service." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group bg-white rounded-2xl p-4 md:p-8 border border-border hover:border-accent hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center"
              >
                <div className="h-16 md:h-24 w-16 md:w-24 rounded-full bg-accent/15 flex items-center justify-center mb-3 md:mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
                  <feature.icon className="h-8 md:h-12 w-8 md:w-12" />
                </div>
                <h3 className="text-lg md:text-2xl font-serif font-bold mb-2 md:mb-4 text-primary group-hover:text-accent transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us / Why Choose Us Section - MOVED UP */}
      <section id="about" className="py-12 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src={destMaldives} alt="Luxury Experience" className="w-full object-cover aspect-[4/3]" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">12K+</p>
                    <p className="text-sm text-muted-foreground">Instagram Followers</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground border-t pt-4">
                  "Taylor's designed the perfect wellness retreat for me. The fitness activities and spa treatments were exactly what I needed!"
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="text-accent font-medium tracking-wider uppercase text-xs md:text-sm">About Taylor</span>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-4 md:mb-6 text-primary">Founder of Type A Traveler</h2>
              <p className="text-muted-foreground text-base md:text-lg mb-4 md:mb-6 leading-relaxed">
              As the owner and founder of Type A Traveler, I have had a strong passion for travel since childhood. 
              Some of my favorite memories are from traveling the world with my family and friends, which fast-tracked my desire to create a luxury travel company that offers my clients core-memory experiences that exceed all expectations. 


              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Life is meant to be lived to the fullest and I’m excited to help my clients do just that.

travel.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {["Wellness & Spa Retreats", "Fitness Adventure Tours", "Yoga & Meditation Experiences", "Virtuoso Exclusive Access"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                Get a Custom Itinerary
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="destinations" className="py-12 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
            <div>
              <span className="text-accent font-medium tracking-wider uppercase text-xs md:text-sm">Wellness Destinations</span>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 text-primary">Featured Retreats</h2>
            </div>
            <Button variant="outline" className="hidden md:flex mt-4 md:mt-0 border-primary text-primary hover:bg-primary hover:text-white">
              View All Destinations <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { img: destMaldives, title: "Maldives Wellness", price: "$5,400", rating: "5.0" },
              { img: destSantorini, title: "Santorini Yoga Retreat", price: "$3,200", rating: "4.9" },
              { img: tourAsia, title: "Bali Fitness Spa", price: "$2,800", rating: "4.9" },
              { img: tourAfrica, title: "Safari Wellness", price: "$4,600", rating: "4.8" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold flex items-center">
                    <Star className="h-3 w-3 text-yellow-500 mr-1 fill-yellow-500" /> {item.rating}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-serif font-semibold mb-1">{item.title}</h3>
                  <div className="flex justify-between items-center mt-3">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Wellness packages from</span>
                      <p className="text-primary font-bold">{item.price}</p>
                    </div>
                    <Button size="sm" variant="ghost" className="hover:bg-accent/20 hover:text-primary-foreground text-primary -mr-2">
                      Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="w-full border-primary text-primary">
              View All Destinations
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section id="tours" className="py-12 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-accent font-medium tracking-wider uppercase text-xs md:text-sm">Wellness Journeys</span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-3 md:mb-4 text-primary">Featured Wellness Experiences</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our specially curated wellness retreats that combine luxury, fitness, and rejuvenation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Maldives Detox Retreat",
                duration: "7 Days",
                price: "$5,400",
                destinations: "Maldives Islands",
                desc: "Ultimate wellness escape with yoga, meditation, spa treatments, and ocean healing in luxury overwater villas.",
                image: destMaldives,
                icon: Compass
              },
              {
                title: "Bali Fitness Journey",
                duration: "10 Days",
                price: "$3,800",
                destinations: "Ubud & Seminyak, Bali",
                desc: "Transformative fitness retreat combining yoga, surf lessons, healthy cuisine, and traditional Balinese healing.",
                image: tourAsia,
                icon: Compass
              },
              {
                title: "Santorini Wellness Escape",
                duration: "8 Days",
                price: "$4,200",
                destinations: "Santorini, Greece",
                desc: "Rejuvenate with yoga sessions overlooking the caldera, Mediterranean spa treatments, and healthy Greek cuisine.",
                image: destSantorini,
                icon: Compass
              }
            ].map((tour, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="group overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/30"
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img 
                    src={tour.image} 
                    alt={tour.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="p-4 md:p-8 bg-white">
                  <h3 className="text-lg md:text-2xl font-serif font-bold mb-2 text-primary">{tour.title}</h3>
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 mb-4 text-muted-foreground text-xs md:text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" /> {tour.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {tour.destinations}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{tour.desc}</p>
                  <div className="flex items-end justify-between pt-4 border-t border-border">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">From</span>
                      <p className="text-2xl font-bold text-primary">{tour.price}</p>
                    </div>
                    <Button className="bg-primary text-white hover:bg-primary/90">
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-12 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-accent font-medium tracking-wider uppercase text-xs md:text-sm">Our Process</span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-3 md:mb-4 text-primary">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We make luxury travel planning simple and seamless. Follow our streamlined process from discovery to departure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />

            {[
              {
                step: "1",
                title: "Discover",
                icon: Search,
                desc: "Tell us about your travel dreams, preferences, and budget. We listen to every detail."
              },
              {
                step: "2",
                title: "Curate",
                icon: Sparkles,
                desc: "Our experts handpick destinations and experiences tailored exclusively for you."
              },
              {
                step: "3",
                title: "Plan",
                icon: MapPin,
                desc: "We handle all logistics, bookings, and arrangements with meticulous attention to detail."
              },
              {
                step: "4",
                title: "Travel",
                icon: Plane,
                desc: "Enjoy your perfectly crafted journey with 24/7 concierge support throughout."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 mb-6 flex items-center justify-center">
                    <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl" />
                    <div className="relative h-16 w-16 rounded-full bg-primary text-white flex items-center justify-center border-4 border-white shadow-lg">
                      <item.icon className="h-8 w-8" />
                    </div>
                  </div>
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Step {item.step}</p>
                  <h3 className="text-lg md:text-2xl font-serif font-bold text-primary mb-2 md:mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 md:mt-16 text-center">
            <p className="text-muted-foreground text-base md:text-lg mb-6 max-w-2xl mx-auto px-4">
              Start your luxury travel journey with us today. Our dedicated team is ready to make your dreams a reality.
            </p>
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
              Get a Custom Itinerary
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 md:py-24 bg-muted/30 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-accent font-medium tracking-wider uppercase text-xs md:text-sm">What Our Guests Say</span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-3 md:mb-4 text-primary">Testimonials</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hear from our delighted travelers about their unforgettable experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Jessica Thompson",
                title: "Wellness Coach",
                text: "Taylor's Maldives wellness retreat was life-changing. The perfect blend of yoga, spa treatments, and luxury. I came back completely rejuvenated.",
                rating: 5,
                image: "JT"
              },
              {
                name: "Michael Chen",
                title: "Fitness Entrepreneur",
                text: "The Bali fitness journey exceeded all expectations. Taylor arranged amazing trainers, healthy cuisine, and the most beautiful villa. Highly recommend!",
                rating: 5,
                image: "MC"
              },
              {
                name: "Amanda Rodriguez",
                title: "Yoga Instructor",
                text: "As a yoga professional, I'm very selective about wellness retreats. Taylor's Santorini escape was perfect - authentic, luxurious, and truly transformative.",
                rating: 5,
                image: "AR"
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-gradient-to-br from-white to-secondary/5 rounded-2xl p-4 md:p-8 border border-border shadow-md hover:border-accent hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex gap-1 mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <Quote className="h-6 md:h-8 w-6 md:w-8 text-accent/30 mb-3 md:mb-4" />
                <p className="text-foreground text-sm md:text-base mb-4 md:mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6 border-t border-border">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-white font-bold">
                      {testimonial.image}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-12 md:py-24 bg-gradient-to-r from-primary via-primary to-primary/90 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 md:w-64 h-48 md:h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-serif font-bold mb-4 md:mb-6">Ready for Your Wellness Journey?</h2>
            <p className="text-white/90 text-base md:text-lg lg:text-xl mb-6 md:mb-10 leading-relaxed px-2">
              Let me create your perfect luxury wellness experience. From fitness adventures to spa retreats, your journey to rejuvenation starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold">
                Plan Your Wellness Journey
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 font-bold"
              >
                Learn More
              </Button>
            </div>

            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/20">
              <p className="text-white/80 text-xs md:text-sm mb-3 md:mb-4">Still have questions? We're here to help!</p>
              <p className="text-white/60 text-xs md:text-sm">
                Follow me on <span className="text-accent font-bold">Instagram @typeatraveler_</span> or DM for inquiries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section - MOVED DOWN */}
      <section id="blog" className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-accent font-medium tracking-wider uppercase text-xs md:text-sm">Wellness Travel Tips</span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-2 text-primary">Taylor's Travel Blog</h2>
            <p className="text-accent font-medium text-xs md:text-sm uppercase tracking-wider mb-4">Fitness, Wellness & Luxury Travel</p>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover wellness travel tips, fitness retreat reviews, and luxury journey inspiration from your Virtuoso advisor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Best Wellness Retreats for 2025",
                excerpt: "My top luxury wellness destinations combining fitness, spa, and rejuvenation.",
                category: "Wellness Guide",
                date: "Mar 15, 2025",
                readTime: "5 min read",
                image: tourAsia
              },
              {
                title: "Fitness While Traveling: My Top Tips",
                excerpt: "How to stay active and healthy while exploring luxury destinations around the world.",
                category: "Fitness Tips",
                date: "Mar 12, 2025",
                readTime: "7 min read",
                image: destMaldives
              },
              {
                title: "Why Virtuoso Travel Makes a Difference",
                excerpt: "Exclusive benefits and experiences you only get through a Virtuoso advisor.",
                category: "Luxury Travel",
                date: "Mar 10, 2025",
                readTime: "6 min read",
                image: tourAsia
              }
            ].map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-border hover:border-accent hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden aspect-video bg-muted">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary px-3 py-1 rounded-full text-white text-xs font-bold">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-3 text-primary group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              View All Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-12 md:py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 md:w-64 h-48 md:h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 md:mb-6">Join My Wellness Community</h2>
          <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-6 md:mb-10 px-2">
            Follow my Instagram for daily wellness travel inspiration, fitness tips, and exclusive behind-the-scenes content.
          </p>
          
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <Input 
              placeholder="Follow @typeatraveler_ on Instagram" 
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12" 
            />
            <Button className="bg-accent text-primary hover:bg-accent/90 h-12 px-4 sm:px-6 font-bold whitespace-nowrap">
              Follow Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <Link href="/">
                <a className="text-2xl font-serif font-bold tracking-tight text-primary block mb-6">
                  Travel by <span className="text-accent">Taylor</span>
                </a>
              </Link>
              <p className="text-muted-foreground mb-6">
                Luxury travel & wellness experiences curated by your Virtuoso Certified Travel Advisor.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: "Instagram", url: "https://www.instagram.com/typeatraveler_/?hl=en" },
                  { icon: Facebook, label: "Facebook", url: "#" },
                  { icon: Linkedin, label: "LinkedIn", url: "#" },
                  { icon: Twitter, label: "Twitter", url: "#" }
                ].map((social) => (
                  <a key={social.label} href={social.url} className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 cursor-pointer border-2 border-primary hover:border-accent group">
                    <social.icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                    <span className="sr-only">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">About Taylor</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Me</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Virtuoso Certification</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Radio Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Travel Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Wellness Retreats</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Yoga Retreats</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Fitness Journeys</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Spa & Detox</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Meditation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Connect</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-accent mt-0.5" />
                  <span>Melbourne, VIC, Australia</span>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="h-5 w-5 text-accent" />
                  <span>@typeatraveler_</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-5 w-5 flex items-center justify-center text-accent">@</div>
                  <span>Taylor@typeatraveler.com/</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2025 Travel by Taylor. All rights reserved. | Virtuoso Certified Travel Advisor</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
