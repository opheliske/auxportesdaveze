import Navbar            from '@/components/public/Navbar'
import Hero              from '@/components/public/Hero'
import About             from '@/components/public/About'
import Rooms             from '@/components/public/Rooms'
import Services          from '@/components/public/Services'
import Region            from '@/components/public/Region'
import PublicPricing     from '@/components/public/PublicPricing'
import Reviews           from '@/components/public/Reviews'
import ReservationForm   from '@/components/public/ReservationForm'
import Footer            from '@/components/public/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Services />
        <Region />
        <PublicPricing />
        <Reviews />
        <ReservationForm />
      </main>
      <Footer />
    </>
  )
}
