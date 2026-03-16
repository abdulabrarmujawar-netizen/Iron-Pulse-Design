import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Dumbbell, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "5000+", label: "Active Members", icon: Users },
  { value: "30+", label: "Pro Trainers", icon: Trophy },
  { value: "20+", label: "Fitness Programs", icon: Dumbbell },
];

const featuredPrograms = [
  {
    title: "Weight Training",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80", // weight training
    desc: "Build muscle mass and increase overall strength with our specialized weight training programs."
  },
  {
    title: "CrossFit",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80", // crossfit
    desc: "High-intensity functional training to improve cardiovascular fitness and endurance."
  },
  {
    title: "Personal Training",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", // personal training
    desc: "1-on-1 coaching tailored to your specific goals, body type, and fitness level."
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Fallback image with gradient overlay. Used a generic placeholder video as well */}
        <div className="absolute inset-0 z-0 bg-black">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-50"
            poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80" // gym hero
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-fitness-woman-working-out-with-a-kettlebell-in-the-gym-40078-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h2 className="text-primary font-display tracking-widest mb-4 flex items-center gap-2">
              <span className="w-12 h-0.5 bg-primary block"></span>
              ELEVATE YOUR POTENTIAL
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-none mb-6">
              BUILD <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-600">STRENGTH.</span><br />
              BUILD CONFIDENCE.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl">
              Join the most premium fitness facility in the city. State-of-the-art equipment, world-class trainers, and a community that pushes you to be your best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/membership">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-display uppercase tracking-wider bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(255,0,64,0.4)] hover:shadow-[0_0_30px_rgba(255,0,64,0.6)] transition-all">
                  Join Now
                </Button>
              </Link>
              <Link href="/programs">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-display uppercase tracking-wider border-border hover:bg-secondary transition-all">
                  Explore Programs
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card border-y border-border/50 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 divide-y md:divide-y-0 md:divide-x divide-border/50">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center pt-8 md:pt-0"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <stat.icon size={32} />
                </div>
                <h3 className="text-5xl font-display font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-muted-foreground uppercase tracking-widest font-display">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights / Features */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
              {/* about gym */}
              <img 
                src="https://pixabay.com/get/g7052e0e964215589a019d4409bb08c02b818bb58ef1cee3b4f31776872a310371024e4c5c0c72d27a3cff8a3d46861983761fbd6643f021615ffd3e94515d5e6_1280.jpg" 
                alt="Gym facility" 
                className="relative z-10 rounded-lg shadow-2xl border border-white/10"
              />
              <div className="absolute -bottom-10 -right-10 bg-card p-6 border border-border shadow-xl rounded-lg z-20 hidden md:block">
                <div className="text-primary font-display text-4xl font-bold mb-1">10+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-primary font-display tracking-widest mb-4 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-primary block"></span>
                WHY CHOOSE US
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">WE ARE MORE THAN JUST A GYM</h3>
              <p className="text-muted-foreground text-lg mb-8">
                Iron Pulse is designed for those who are serious about their results. From premium equipment to expert coaching, we provide everything you need to transform your body and mind.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Modern, state-of-the-art equipment",
                  "Professional certified trainers",
                  "Diverse fitness programs & classes",
                  "Nutrition guidance and planning"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary" size={24} />
                    <span className="text-lg text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about">
                <Button variant="outline" className="font-display uppercase tracking-wider">
                  Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-primary font-display tracking-widest mb-4 flex items-center justify-center gap-2">
              <span className="w-8 h-0.5 bg-primary block"></span>
              OUR CLASSES
              <span className="w-8 h-0.5 bg-primary block"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">FEATURED PROGRAMS</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPrograms.map((prog, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-xl bg-background border border-border"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors duration-500" />
                  <img 
                    src={prog.image} 
                    alt={prog.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 relative z-20 -mt-10 mx-4 bg-card rounded-lg border border-border shadow-lg group-hover:border-primary/50 transition-colors duration-300">
                  <h4 className="text-2xl font-display font-bold mb-3">{prog.title}</h4>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{prog.desc}</p>
                  <Link href="/programs" className="text-primary font-bold uppercase tracking-wider text-sm flex items-center hover:text-white transition-colors">
                    View Details <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/programs">
              <Button size="lg" className="font-display uppercase tracking-widest bg-primary hover:bg-primary/90 text-white">
                View All Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/90 z-10 mix-blend-multiply" />
          {/* gym background red */}
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&q=80" 
            alt="Gym CTA" 
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">READY TO CHANGE YOUR LIFE?</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Stop waiting for tomorrow. Join Iron Pulse Fitness today and start your journey towards a stronger, healthier you.
          </p>
          <Link href="/membership">
            <Button size="lg" className="h-16 px-10 text-xl font-display uppercase tracking-widest bg-white text-primary hover:bg-gray-100 shadow-2xl">
              Become a Member
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
