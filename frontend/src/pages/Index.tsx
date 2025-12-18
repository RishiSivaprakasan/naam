import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ProductSlider from '@/components/ProductSlider';
import Categories from '@/components/Categories';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import HomeVideos from '@/components/HomeVideos';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <ProductSlider />
      <Categories />
      <HomeVideos />
      <Stats />
      <Testimonials />

    </Layout>
  );
};

export default Index;
