"use client";

import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Cuisine from "@/components/Cuisine";
import FeaturedMenu from "@/components/FeaturedMenu";
import ChefRecommendations from "@/components/ChefRecommendations";
import Gallery from "@/components/Gallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import Events from "@/components/Events";
import Testimonials from "@/components/Testimonials";
import ReservationForm from "@/components/ReservationForm";
import InstagramFeed from "@/components/InstagramFeed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="min-h-screen w-full flex flex-col bg-warm-white text-charcoal">
        <Hero />
        <About />
        <Cuisine />
        <FeaturedMenu />
        <ChefRecommendations />
        <Gallery />
        <WhyChooseUs />
        <Events />
        <Testimonials />
        <ReservationForm />
        <InstagramFeed />
        <Contact />
      </main>
      <Footer />
      <MobileStickyCTA />
    </SmoothScroll>
  );
}
