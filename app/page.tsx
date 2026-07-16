// app/page.tsx
import Hero from "@/components/Hero";
import Cards from "@/components/Cards";

export default function HomePage() {
  return (
    <>
      <Hero
        title="Stories from the road"
        subtitle="A tiny travel magazine — hand-built, one journey at a time."
      />
      <section className="intro">
        <p>
          We chase good light, slow trains, and the kind of meal you remember for
          years. Here are a few places worth the trip.
        </p>
      </section>
      <Cards />
    </>
  );
}