import { useState, useEffect } from 'react'
import './App.css'
import HeroSection from '../components/HeroSection.jsx'
import Cards from '../components/Cards.jsx'

export default function App() {
  return(
    <div className="bg-[#1f2229]">
      <HeroSection />
      <Cards/>
    </div>
  );
}