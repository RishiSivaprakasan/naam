import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ProductSlider from '@/components/ProductSlider';
import Categories from '@/components/Categories';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <ProductSlider />
      <Categories />
      <Stats />
      <Testimonials />
    </Layout>
  );
};

export default Index;
