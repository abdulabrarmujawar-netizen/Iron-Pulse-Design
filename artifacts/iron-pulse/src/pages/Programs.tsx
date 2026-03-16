import { motion } from "framer-motion";
import { Link } from "wouter";
import { Clock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const programs = [
  {
    id: 1,
    title: "Weight Training",
    price: 49,
    duration: "60 Min",
    trainer: "Marcus Johnson",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80",
    desc: "A comprehensive strength building program focusing on compound movements to maximize muscle hypertrophy and raw power."
  },
  {
    id: 2,
    title: "Cardio Training",
    price: 39,
    duration: "45 Min",
    trainer: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80",
    desc: "High-energy sessions designed to torch calories, improve heart health, and build endurance through varied intervals."
  },
  {
    id: 3,
    title: "CrossFit",
    price: 59,
    duration: "75 Min",
    trainer: "Jake Torres",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    desc: "Constantly varied functional movements performed at high intensity. Prepare for the unknown and unknowable."
  },
  {
    id: 4,
    title: "Personal Training",
    price: 99,
    duration: "60 Min",
    trainer: "Lisa Park",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    desc: "Dedicated 1-on-1 coaching customized completely to your unique physiology, goals, and limitations."
  },
  {
    id: 5,
    title: "Yoga & Flexibility",
    price: 35,
    duration: "60 Min",
    trainer: "Amir Hassan",
    image: "https://images.unsplash.com/photo-1599901860904-17e066cebc79?w=800&q=80",
    desc: "Enhance mobility, balance, and mental clarity while aiding recovery from intense lifting sessions."
  },
  {
    id: 6,
    title: "Body Transformation",
    price: 79,
    duration: "90 Min",
    trainer: "Rachel Kim",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    desc: "An intensive boot-camp style program mixing lifting, cardio, and strict nutrition accountability for rapid results."
  }
];

export default function Programs() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="bg-card py-16 border-b border-border text-center">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">OUR PROGRAMS</h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-display tracking-widest uppercase text-sm">
          <span>Home</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary">Programs</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-xl overflow-hidden group hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-primary/5"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/30 z-10 group-hover:bg-black/10 transition-colors" />
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 z-20 bg-primary text-white font-display font-bold px-4 py-1 rounded-sm">
                  ${program.price}<span className="text-xs font-sans font-normal">/mo</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-display font-bold mb-3">{program.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 min-h-[60px]">{program.desc}</p>
                
                <div className="flex items-center justify-between border-t border-border/50 pt-4 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Clock size={16} className="text-primary" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <User size={16} className="text-primary" />
                    <span>{program.trainer}</span>
                  </div>
                </div>

                <Link href="/membership">
                  <Button className="w-full font-display tracking-widest uppercase group-hover:bg-primary group-hover:text-white transition-colors">
                    Join Program
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
