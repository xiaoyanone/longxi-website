import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CoreExpertise from "../components/CoreExpertise";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CoreExpertise />
      </main>
      <Footer />
    </>
  );
}
