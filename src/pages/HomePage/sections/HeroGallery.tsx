import ImageOrVideo from "@/components/ui/ImageOrVideo";
import Carousel from "@/components/ui/Carousel";
import { motion } from "motion/react";

interface GalleryItem {
  imageSrc: string;
  isLogo?: boolean;
}

const items: GalleryItem[] = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1784422393155-42x2hkv4.png"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1784422393158-qb5appwv.png"
  },
  {
    imageSrc: "https://picsum.photos/seed/1651354754/1200/800"
  },
  {
    imageSrc: "https://picsum.photos/seed/1765942/1200/800"
  }
];

export default function HeroGallerySection() {
  return (
    <section data-webild-section="hero-gallery" id="hero-gallery" className="w-full h-svh bg-background">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="w-full h-full"
      >
        <Carousel className="w-full h-full" itemClassName="w-full h-full">
          {items.map((item, index) => (
            <div key={index} className={`relative w-full h-full ${item.isLogo ?'bg-background flex items-center justify-center' : ''}`}>
              <ImageOrVideo
                imageSrc={item.imageSrc}
                className={`w-full h-full ${item.isLogo ?'object-contain p-8' : 'object-cover'} rounded-none`}
              />
              {index === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                  className="absolute inset-x-0 bottom-1/4 flex justify-center pointer-events-none"
                >
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground text-center">
                    Hamsa Luxe Events
                  </h1>
                </motion.div>
              )}
            </div>
          ))}
        </Carousel>
      </motion.div>
    </section>
  );
}