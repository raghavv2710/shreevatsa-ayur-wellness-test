import WellnessTipGenerator from "@/components/WellnessTipGenerator";

export default function WellnessTipsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          AI Wellness Tip Generator
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Create personalized wellness content in seconds. Just provide a topic and let our AI do the rest.
        </p>
      </div>
      <WellnessTipGenerator />
    </div>
  );
}
