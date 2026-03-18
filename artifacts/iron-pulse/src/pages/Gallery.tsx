import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Using Unsplash images for a masonry style gallery
const galleryImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",   // gym floor with weights
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80",   // dumbbell training
  "https://images.unsplash.com/photo-1540496905036-5937c10647cc?w=800&q=80",   // weight rack
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",   // crossfit deadlift
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",   // personal training
  "/images/gym-facility.jpg",                                                    // gym interior
  "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80",   // dumbbell rack
  "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80",      // gym equipment room
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80",   // large gym interior
  "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80",   // weight training bench
  "https://images.unsplash.com/photo-1526506159807-6c003fa87ab6?w=800&q=80",   // athlete workout
  "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80"    // gym full panorama
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="bg-card py-16 border-b border-border text-center">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">GALLERY</h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-display tracking-widest uppercase text-sm">
          <span>Home</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary">Gallery</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-xl bg-card border border-border"
              onClick={() => setSelectedImage(src)}
            >
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center mix-blend-overlay" />
              <img 
                src={src} 
                alt={`Gym facility ${idx + 1}`} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Preview"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
