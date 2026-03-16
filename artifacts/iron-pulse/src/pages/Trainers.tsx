import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook } from "lucide-react";

const trainers = [
  {
    id: 1,
    name: "Marcus Johnson",
    role: "Strength & Conditioning",
    exp: "8 Years Exp.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=111111", // Using avatar due to typical stock photo issues for precise portraits, styling matches dark theme
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Cardio & HIIT",
    exp: "6 Years Exp.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=111111",
  },
  {
    id: 3,
    name: "Jake Torres",
    role: "CrossFit Expert",
    exp: "10 Years Exp.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jake&backgroundColor=111111",
  },
  {
    id: 4,
    name: "Lisa Park",
    role: "Personal Trainer",
    exp: "5 Years Exp.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa&backgroundColor=111111",
  },
  {
    id: 5,
    name: "Amir Hassan",
    role: "Yoga & Flexibility",
    exp: "7 Years Exp.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amir&backgroundColor=111111",
  },
  {
    id: 6,
    name: "Rachel Kim",
    role: "Body Transformation",
    exp: "9 Years Exp.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel&backgroundColor=111111",
  }
];

export default function Trainers() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="bg-card py-16 border-b border-border text-center">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">EXPERT TRAINERS</h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-display tracking-widest uppercase text-sm">
          <span>Home</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary">Trainers</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-lg text-muted-foreground">
            Our team of certified professionals is dedicated to pushing you beyond your limits. 
            With years of experience across various disciplines, they have the knowledge to help you achieve your specific goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card rounded-xl overflow-hidden border border-border group"
            >
              <div className="aspect-square bg-muted relative overflow-hidden flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-contain relative z-20 drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Social Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-30 bg-gradient-to-t from-black/90 to-transparent">
                  <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
              <div className="p-6 text-center border-t border-border">
                <h3 className="text-2xl font-display font-bold mb-1">{trainer.name}</h3>
                <p className="text-primary font-display tracking-widest uppercase text-sm mb-2">{trainer.role}</p>
                <p className="text-muted-foreground text-sm">{trainer.exp}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
