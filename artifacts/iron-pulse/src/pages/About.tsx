import { motion } from "framer-motion";
import { Target, Shield, HeartPulse, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      {/* Page Header */}
      <div className="bg-card py-16 border-b border-border text-center">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">ABOUT US</h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-display tracking-widest uppercase text-sm">
          <span>Home</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary">About</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/20 blur-[50px] rounded-full z-0" />
            {/* about story */}
            <img 
              src="https://pixabay.com/get/gdeba5f8b2c5fa64d614fc20c21a18ed48eec34e267486e6da9640f2e2cbce6fb11f53f3e3499ae841161a76186f903f672db0eccc9c9f9e3eb876230346e5fad_1280.jpg" 
              alt="Gym floor" 
              className="relative z-10 rounded-xl shadow-2xl border border-border"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-primary font-display tracking-widest mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary block"></span>
              OUR STORY
            </h2>
            <h3 className="text-4xl font-display font-bold mb-6">FORGING CHAMPIONS SINCE 2014</h3>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Iron Pulse Fitness began with a simple belief: everyone deserves access to a facility that truly cares about their progress. What started as a small, hardcore lifting garage has evolved into the city's premier fitness destination.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We've created an environment where beginners feel welcomed and professionals feel challenged. Our facility boasts top-tier equipment, but our real pride is the community we've built—a community that supports, motivates, and inspires each other daily.
            </p>
            
            <div className="grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">10k+</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground">Transformations</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">24/7</div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground">Access Hours</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-colors">
            <Target className="text-primary w-12 h-12 mb-6" />
            <h4 className="text-2xl font-display font-bold mb-4">OUR MISSION</h4>
            <p className="text-muted-foreground">To empower individuals to reach their absolute peak physical and mental potential through expert guidance, premium facilities, and a supportive community.</p>
          </div>
          <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-colors">
            <Shield className="text-primary w-12 h-12 mb-6" />
            <h4 className="text-2xl font-display font-bold mb-4">OUR VISION</h4>
            <p className="text-muted-foreground">To be the global standard for fitness excellence, inspiring millions to embrace strength training and healthy living as lifelong pursuits.</p>
          </div>
          <div className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-colors">
            <HeartPulse className="text-primary w-12 h-12 mb-6" />
            <h4 className="text-2xl font-display font-bold mb-4">CORE VALUES</h4>
            <p className="text-muted-foreground">Integrity in our coaching, relentless pursuit of excellence, inclusive community building, and an uncompromising commitment to our members' success.</p>
          </div>
        </div>

        {/* Facilities Section */}
        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-primary font-display tracking-widest mb-4 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-primary block"></span>
                PREMIUM AMENITIES
              </h2>
              <h3 className="text-4xl font-display font-bold mb-8">WORLD-CLASS FACILITIES</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {[
                  "Free Weights Area (up to 150lbs)",
                  "Olympic Lifting Platforms",
                  "Advanced Cardio Theater",
                  "Functional Training Turf",
                  "Recovery & Sauna Rooms",
                  "Locker Rooms with Showers",
                  "Protein Shake Bar",
                  "Pro Shop & Supplements"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* facility 1 */}
              <img src="https://images.unsplash.com/photo-1540496905036-5937c10647cc?w=500&q=80" alt="Weights" className="w-full h-48 object-cover rounded-lg" />
              {/* facility 2 */}
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80" alt="Cardio" className="w-full h-48 object-cover rounded-lg mt-8" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
