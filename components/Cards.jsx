import { useState, useEffect, useRef } from 'react'


export default function Cards(){
    const [characters, setCharacters] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [searchName, setSearchName] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [speciesFilter, setSpeciesFilter] = useState('')
    const charactersRef = useRef(null)
    
    useEffect(() => {
      const fetchCharacters = async () => {
        try {
          const params = new URLSearchParams({
            page: currentPage,
            ...(searchName && { name: searchName }),
            ...(statusFilter && { status: statusFilter }),
            ...(speciesFilter && { species: speciesFilter })
          })
          const response = await fetch(`https://rickandmortyapi.com/api/character?${params}`)
          const data = await response.json()
          setCharacters(data.results || [])
          setTotalPages(data.info?.pages || 1)
        } catch (error) {
          console.error('Error fetching characters:', error)
          setCharacters([])
          setTotalPages(1)
        }
      }
      
      fetchCharacters()
    }, [currentPage, searchName, statusFilter, speciesFilter])

    return(
         <div className="container mx-auto px-4 py-8">
        <h2 ref={charactersRef} className="text-6xl font-bold text-center mb-8 text-white">Characters</h2>
        
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchName}
              onChange={(e) => {
                setSearchName(e.target.value)
                setCurrentPage(1)
              }}
              className="flex-1 px-4 py-2 rounded bg-[#181a1b] text-white border border-gray-600 focus:border-[#ffa21a] focus:outline-none"
            />
            
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="px-4 py-2 rounded bg-[#181a1b] text-white border border-gray-600 focus:border-[#ffa21a] focus:outline-none"
            >
              <option value="">All Status</option>
              <option value="alive">Alive</option>
              <option value="dead">Dead</option>
              <option value="unknown">Unknown</option>
            </select>
            
            <select
              value={speciesFilter}
              onChange={(e) => {
                setSpeciesFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="px-4 py-2 rounded bg-[#181a1b] text-white border border-gray-600 focus:border-[#ffa21a] focus:outline-none"
            >
              <option value="">All Species</option>
              <option value="human">Human</option>
              <option value="alien">Alien</option>
              <option value="robot">Robot</option>
              <option value="mythological creature">Mythological Creature</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.length > 0 ? characters.map(character => (
            <div key={character.id} className="rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow bg-[#181a1b] hover:scale-105 hover:transition-transform">
              <img src={character.image} alt={character.name} className="w-full h-64 object-cover" />
              
              <div className="p-4">
                <h3 className="text-xl font-bold text-white mb-2 hover:text-[#ffa21a] cursor-pointer">{character.name}</h3>

                <div className="flex items-center mb-2">
                  <span className={`w-3 h-3 rounded-full mr-2 ${
                    character.status === 'Alive' ? 'bg-green-500' :
                    character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'
                  }`}></span>
                  <span className="text-gray-300">{character.status} - {character.species}</span>
                </div>
                
                <div className="text-sm text-gray-400 mb-1">
                  <strong>Last known location:</strong>
                  <div className="text-gray-200 hover:text-[#ffa21a] cursor-pointer">{character.location.name}</div>
                </div>
                
                <div className="text-sm text-gray-400">
                  <strong>First seen in:</strong>
                  <div className="text-gray-200 hover:text-[#ffa21a] cursor-pointer">{character.origin.name}</div>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full text-center text-white text-xl py-8">
              No characters found
            </div>
          )}
        </div>
        
        <div className="flex justify-center items-center mt-8 gap-4">
          <button 
            onClick={() => {
              setCurrentPage(prev => Math.max(prev - 1, 1))
              charactersRef.current?.scrollIntoView({ behavior: 'smooth' })
            }}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-[#ffa21a] text-black font-bold rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff8c00]"
          >
            Previous
          </button>
          
          <span className="text-white font-bold">
            Page {currentPage} of {totalPages}
          </span>
          
          <button 
            onClick={() => {
              setCurrentPage(prev => Math.min(prev + 1, totalPages))
              charactersRef.current?.scrollIntoView({ behavior: 'smooth' })
            }}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-[#ffa21a] text-black font-bold rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff8c00]"
          >
            Next
          </button>
        </div>
      </div>
    );

}