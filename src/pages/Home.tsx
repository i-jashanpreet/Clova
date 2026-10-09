import { Helmet } from 'react-helmet-async';
import Hero from '../sections/Hero';
import Problem from '../sections/Problem';
import Answer from '../sections/Answer';
import InteractiveDemo from '../sections/InteractiveDemo';
import HowItWorks from '../sections/HowItWorks';
import MarketplacePreview from '../sections/MarketplacePreview';
import Impact from '../sections/Impact';
import Voices from '../sections/Voices';
import FAQ from '../sections/FAQ';
import FinalCTA from '../sections/FinalCTA';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Clova - The Clothing Circularity Platform</title>
        <meta name="description" content="Discover ways to resell, donate, reuse, upcycle or recycle your clothes." />
      </Helmet>
      <Hero />
      <Problem />
      <Answer />
      <InteractiveDemo />
      <HowItWorks />
      <MarketplacePreview />
      <Impact />
      <Voices />
      <FAQ />
      <FinalCTA />
    </>
  );
};

export default Home;
