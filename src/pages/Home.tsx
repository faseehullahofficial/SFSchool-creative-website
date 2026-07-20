import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Facilities from "../components/Facilities";
import Courses from "../components/Courses";
import Teachers from "../components/Teachers";
import Gallery from "../components/Gallery";
import Events from "../components/Events";
import Notices from "../components/Notices";
import FAQ from "../components/FAQ";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Admission from "../components/Admission";

interface HomeProps {
  searchQuery: string;
}

export default function Home({ searchQuery }: HomeProps) {
  return (
    <div className="animate-fade-in" id="landing-portal">
      {/* Hero Header */}
      <Hero />
      
      {/* General Description */}
      <About />
      
      {/* Highlights Catalog */}
      <Facilities />
      
      {/* Curriculum Listings */}
      <Courses searchQuery={searchQuery} />
      
      {/* Faculty Profiles */}
      <Teachers />
      
      {/* Visual Archives */}
      <Gallery />
      
      {/* Notice Bulletins */}
      <Notices />

      {/* Calendar Schedules */}
      <Events />

      {/* Accordion FAQ support */}
      <FAQ />

      {/* Community slider reviews */}
      <Testimonials />

      {/* Dynamic Admission Application */}
      <Admission />

      {/* Integrated Contact form & simulated Maps coordinates */}
      <Contact />
    </div>
  );
}
