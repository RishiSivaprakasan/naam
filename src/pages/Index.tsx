import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Products from '@/components/Products';
import Categories from '@/components/Categories';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <Products />
      <Categories />
      <Stats />
      <Testimonials />
      <Contact />
    </Layout>
  );
};

export default Index;
