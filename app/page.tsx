import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Specialties from '@/components/Specialties'
import CTA from '@/components/CTA'
import AboutTherapist from '@/components/AboutTherapist'
import OfficeSection from '@/components/OfficeSection'
import FAQ from '@/components/FAQ'
import Professional from '@/components/Professional'
import Footer from '@/components/Footer'
import Header from '@/components/Header'


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Specialties />
      <CTA />
      <AboutTherapist />
      <OfficeSection />
      <FAQ />
      <Professional />
      <Footer />
    </>
  )
}