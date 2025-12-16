 
import { Container } from "@/components/ui/container";

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-background to-muted py-32 sm:py-24 lg:py-32 bg-purple-500">
      <Container>
        <div className="mx-auto max-w-7xl text-center "> 

          {/* Heading */}
          <h1 className="text-balance text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            IT Solutions That{" "}
            <span className="text-primary">Grow Your Business</span>
          </h1> 
        </div>
      </Container>
    </section>
  );
}
