import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { Concerns } from "@/components/Concerns";
import { Services } from "@/components/Services";
import { Flow } from "@/components/Flow";
import { Counselors } from "@/components/Counselors";
import { Voices } from "@/components/Voices";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <About />
      <Concerns />
      <Services />
      <Flow />
      <Counselors />
      <Voices />
      <Faq />
      <Cta />
      <Footer />
      <StickyCta />
    </main>
  );
}
