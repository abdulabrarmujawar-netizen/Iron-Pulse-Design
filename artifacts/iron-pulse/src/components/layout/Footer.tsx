import { Link } from "wouter";
import { Zap, Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-md text-white">
                <Zap size={20} className="fill-current" />
              </div>
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                IRON<span className="text-primary">PULSE</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-6">
              Premium fitness facility dedicated to helping you build strength, confidence, and a healthier lifestyle.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-6 text-white">QUICK LINKS</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Classes & Programs</Link></li>
              <li><Link href="/trainers" className="text-muted-foreground hover:text-primary transition-colors">Our Trainers</Link></li>
              <li><Link href="/membership" className="text-muted-foreground hover:text-primary transition-colors">Membership Plans</Link></li>
              <li><Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors">Facility Gallery</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-6 text-white">CONTACT US</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-muted-foreground">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>123 Iron Pulse Ave,<br />New York NY 10001</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <Phone className="text-primary shrink-0" size={20} />
                <span>+1 212-555-0180</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <Mail className="text-primary shrink-0" size={20} />
                <span>info@ironpulsefitness.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-6 text-white">NEWSLETTER</h4>
            <p className="text-muted-foreground mb-4">Subscribe to get tips, news and offers.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-background border border-border px-4 py-2 w-full focus:outline-none focus:border-primary transition-colors"
              />
              <button className="bg-primary text-white px-4 py-2 hover:bg-primary/90 transition-colors">
                <Zap size={20} className="fill-current" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Iron Pulse Fitness. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <Link href="/admin/login" className="hover:text-primary transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
