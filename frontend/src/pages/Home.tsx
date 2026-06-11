import PageTransition from '../components/PageTransition';
import Hero from '../sections/Home/Hero';
import Problem from '../sections/Home/Problem';
import Ecosystem from '../sections/Home/Ecosystem';
import Predictive from '../sections/Home/Predictive';
import ControlCenter from '../sections/Home/ControlCenter';
import OSModules from '../sections/Home/OSModules';
import Trust from '../sections/Home/Trust';
import HomeCTA from '../sections/Home/HomeCTA';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Problem />
      <Ecosystem />
      <Predictive />
      <ControlCenter />
      <OSModules />
      <Trust />
      <HomeCTA />
    </PageTransition>
  );
}
