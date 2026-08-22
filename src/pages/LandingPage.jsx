import React from 'react';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import Categories from '../components/Categories';
import HowItWorks from '../components/HowItWorks';
import PopularDishes from '../components/PopularDishes';
import CtaBanner from '../components/CtaBanner';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <Categories />
      <HowItWorks />
      <PopularDishes />
      <CtaBanner />
      <Footer />
    </>
  );
}
