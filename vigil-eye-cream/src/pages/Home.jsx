import SEO from '../components/SEO.jsx'
import Hero from '../components/Hero.jsx'
import ProblemSection from '../components/ProblemSection.jsx'
import RitualSteps from '../components/RitualSteps.jsx'
import Ingredients from '../components/Ingredients.jsx'
import Testimonials from '../components/Testimonials.jsx'
import PricingCTA from '../components/PricingCTA.jsx'
import '../styles/Home.css'

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vigil Skincare Co.',
    url: 'https://www.vigilskincare.com/',
    logo: 'https://www.vigilskincare.com/favicon.svg',
    sameAs: ['https://instagram.com', 'https://tiktok.com'],
  }

  return (
    <>
      <SEO
        title="Eye Cream for Eyes That Don't Rest"
        description="Vigil is a restorative eye cream built for late nights and early mornings. Caffeine, peptides and squalane soften dark circles and puffiness in two weeks."
        path="/"
        jsonLd={jsonLd}
      />
      <Hero />
      <ProblemSection />
      <RitualSteps />
      <Ingredients />
      <Testimonials />
      <PricingCTA />
    </>
  )
}
