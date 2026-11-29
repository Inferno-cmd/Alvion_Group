import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import OurSolution from './components/Services/Our Solution'
import About from './components/About/About'
import Social from './components/Social/social'
import Servicesoffering from './components/Servicesoffering/services'
import SupportPlans from './components/SupportPlans/SupportPlans'
import FAQs from './components/FAQs/FAQs'
import Testimonial from './components/Testimonial/Testimonial'
import Partners from './components/Partners/Partners'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import PrivacyPrompt from './components/PrivacyPrompt/PrivacyPrompt'
import QuickContact from './components/QuickContact/QuickContact'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <OurSolution/>
      <About/> 
      <Social/>
      <Servicesoffering/>
      <SupportPlans/>
      <Testimonial/>
     
      <Partners/>
      <FAQs/>
      <Contact/>
      <Footer/>
      <PrivacyPrompt/>
      <QuickContact/>
    </div>
  )
} 
export default App