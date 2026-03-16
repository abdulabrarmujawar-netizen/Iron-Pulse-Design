import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const articles = [
  {
    id: 1,
    title: "5 Proven Muscle Building Techniques",
    excerpt: "Discover the science-backed methods to accelerate muscle hypertrophy and break through frustrating plateaus in your training regimen.",
    date: "Oct 12, 2023",
    author: "Marcus Johnson",
    category: "Training",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80"
  },
  {
    id: 2,
    title: "The Ultimate Weight Loss Guide",
    excerpt: "Forget crash diets. Learn sustainable, effective strategies combining nutrition and resistance training for long-term fat loss.",
    date: "Oct 05, 2023",
    author: "Sarah Chen",
    category: "Nutrition",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80"
  },
  {
    id: 3,
    title: "Nutrition Tips for Peak Performance",
    excerpt: "What to eat before and after your workout to maximize energy, enhance recovery, and build lean muscle mass efficiently.",
    date: "Sep 28, 2023",
    author: "Rachel Kim",
    category: "Nutrition",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80" // healthy food
  },
  {
    id: 4,
    title: "CrossFit vs Traditional Training",
    excerpt: "An objective breakdown of the pros and cons of functional fitness programming compared to standard bodybuilding splits.",
    date: "Sep 15, 2023",
    author: "Jake Torres",
    category: "Training",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
  },
  {
    id: 5,
    title: "10 Cardio Workouts for Fat Loss",
    excerpt: "Bored of the treadmill? Try these high-intensity interval routines that burn more calories in half the time.",
    date: "Sep 02, 2023",
    author: "Sarah Chen",
    category: "Cardio",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80"
  },
  {
    id: 6,
    title: "How to Stay Motivated at the Gym",
    excerpt: "Psychological strategies to keep showing up even when motivation fades and discipline needs to take over.",
    date: "Aug 21, 2023",
    author: "Lisa Park",
    category: "Mindset",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="bg-card py-16 border-b border-border text-center">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">FITNESS BLOG</h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-display tracking-widest uppercase text-sm">
          <span>Home</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary">Blog</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-xl overflow-hidden group flex flex-col hover:border-primary/50 transition-colors"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 left-4 z-20 bg-primary text-white font-display text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                  {article.category}
                </div>
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} className="text-primary" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} className="text-primary" />
                    <span>{article.author}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-4 border-t border-border/50">
                  <a href="#" className="inline-flex items-center text-primary font-bold uppercase tracking-wider text-sm hover:text-white transition-colors">
                    Read Article <ArrowRight size={16} className="ml-2" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
