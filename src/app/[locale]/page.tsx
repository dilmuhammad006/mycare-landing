import { About } from '../../modules/home/About'
import { Benefits } from '../../modules/home/Benefits'
import { Blog } from '../../modules/home/Blog'
import { FAQ } from '../../modules/home/FAQ'
import { Hero } from '../../modules/home/Hero'
import { Highlights } from '../../modules/home/Highlights'
import { Intro } from '../../modules/home/Intro'
import { Partners } from '../../modules/home/Partners'
import { ServiceList } from '../../modules/home/ServiceList'
import { Services } from '../../modules/home/Services'
import { Stats } from '../../modules/home/Stats'
import { Why } from '../../modules/home/Why'
import { ReviewStories } from '../../modules/reviews'

const Home = () => {
  return (
    <div className="min-h-screen">
      <Intro />
      <Hero />
      <Partners />
      <Stats />
      <Services />
      <Why />
      <ServiceList />
      <About />
      <Benefits />
      <FAQ />
      <Highlights />
      <ReviewStories />
      <Blog />
    </div>
  )
}

export default Home

Home.displayName = 'Home'
