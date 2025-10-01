import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const teamImage = PlaceHolderImages.find((p) => p.id === 'sandalwood_soap'); // Using a placeholder for now

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <section className="text-center mb-16">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
            Our Story
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Shreevatsa Ayur Wellness was born from a passion for holistic well-being and a deep respect for ancient Ayurvedic traditions. We believe that true wellness comes from a harmonious balance of mind, body, and spirit.
          </p>
        </section>

        <section className="mb-16">
          <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-lg">
            <Image
              src={teamImage?.imageUrl ?? 'https://picsum.photos/seed/team/1280/720'}
              alt="Our Team"
              fill
              className="object-cover"
              data-ai-hint="team nature"
            />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-headline text-3xl font-semibold mb-8 text-center">Our Mission</h2>
          <p className="text-center text-lg text-muted-foreground leading-relaxed">
            Our mission is to bring you the purest and most effective Ayurvedic products, crafted with integrity and care. We source the finest natural ingredients, staying true to traditional formulations while ensuring the highest standards of quality and purity. We aim to empower you on your journey to optimal health and radiant vitality.
          </p>
        </section>

        <section>
          <h2 className="font-headline text-3xl font-semibold mb-8 text-center">Connect With Us</h2>
          <p className="text-center text-lg text-muted-foreground">
            We are more than just a brand; we are a community. Follow our journey and join the conversation on our social media channels.
          </p>
          <div className="mt-8 flex justify-center gap-4">
             <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Facebook
             </a>
             <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Instagram
             </a>
             <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Twitter
             </a>
          </div>
        </section>
      </div>
    </div>
  );
}
