import TextAnimation from '@/components/ui/TextAnimation';

export default function HamsaLuxeTextSection() {
  return (
    <div data-webild-section="hamsa-luxe-text" id="hamsa-luxe-text" className="w-full py-24 flex items-center justify-center">
      <div className="w-content-width mx-auto text-center">
        <TextAnimation 
          text="Hamsa Luxe Events" 
          variant="fade" 
          gradientText={false} 
          tag="h2" 
          className="text-5xl md:text-7xl font-bold text-foreground" 
        />
      </div>
    </div>
  );
}