import ImageOrVideo from "@/components/ui/ImageOrVideo";
import Carousel from "@/components/ui/Carousel";
import { motion } from "motion/react";

const items = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1784412977431-tr4ghd1f.png",
    isLogo: true
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1783812789291-y11sm4uj.jpg"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1783812789293-tq9ewvr5.png"
  },
  {
    imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-notepad-medium-shot_23-2148336946.jpg"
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
            <div key={index} className={`w-full h-full ${item.isLogo ? 'bg-background flex items-center justify-center' : ''}`}>
              <ImageOrVideo
                imageSrc={item.imageSrc}
                className={`w-full h-full ${item.isLogo ? 'object-contain p-8 md:p-16' : 'object-cover'} rounded-none`}
              />
            </div>
          ))}
        </Carousel>
      </motion.div>
    </section>
  );
}