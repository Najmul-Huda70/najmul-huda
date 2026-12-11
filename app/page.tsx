import Hero from "@/components/pages/home/Hero";
import TechStackKeyboard from "@/components/TechStackKeyboard";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section
        className="keyboard-fullscreen-section"
        aria-label="Keyboard demo"
      >
        <div className="mx-auto w-full max-w-6xl">
          <TechStackKeyboard />
        </div>
      </section>
    </>
  );
}
