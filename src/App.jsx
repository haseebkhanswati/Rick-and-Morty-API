import { useState, useRef, useEffect } from 'react'
import HeroSection from '../components/HeroSection.jsx'
import Cards from '../components/Cards.jsx'
import CharacterDetails from '../components/CharacterDetails.jsx'

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)
  const [savedCardsState, setSavedCardsState] = useState(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname)
    }
    
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const showCharacterDetails = (characterId, characterName) => {
    // Save current Cards state before navigating
    if (cardsRef.current) {
      setSavedCardsState(cardsRef.current.getState())
    }
    const slug = characterName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    const newPath = `/character/${characterId}/${slug}`
    window.history.pushState(null, '', newPath)
    setCurrentPath(newPath)
  }

  const goBackToHome = () => {
    window.history.pushState(null, '', '/')
    setCurrentPath('/')
    // Restore Cards state after component mounts
    setTimeout(() => {
      if (cardsRef.current && savedCardsState) {
        cardsRef.current.setState(savedCardsState)
      }
    }, 0)
  }

  // Check if current path is a character detail page
  const characterMatch = currentPath.match(/^\/character\/(\d+)\//)
  if (characterMatch) {
    const characterId = characterMatch[1]
    return (
      <CharacterDetails 
        characterId={characterId}
        onBack={goBackToHome}
      />
    )
  }

  return(
    <div className="bg-[#1f2229]">
      <HeroSection />
      <Cards ref={cardsRef} onCharacterClick={showCharacterDetails} />
    </div>
  );
}