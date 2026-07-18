import ImageOrVideo from "@/components/ui/ImageOrVideo";
import Carousel from "@/components/ui/Carousel";

const items = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1784412977431-tr4ghd1f.png"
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
      <Carousel className="w-full h-full" itemClassName="w-full h-full">
        {items.map((item, index) => (
          <ImageOrVideo
            key={index}
            imageSrc={item.imageSrc}
            className="w-full h-full object-cover rounded-none"
          />
        ))}
      </Carousel>
    </section>
  );
}