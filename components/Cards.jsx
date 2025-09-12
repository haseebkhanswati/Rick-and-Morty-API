import { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react'

const Cards = forwardRef(function Cards({ onCharacterClick }, ref) {
    const [characters, setCharacters] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [searchName, setSearchName] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [speciesFilter, setSpeciesFilter] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const charactersRef = useRef(null)
    
    useImperativeHandle(ref, () => ({
      getState: () => ({
        currentPage,
        searchName,
        statusFilter,
        speciesFilter
      }),
      setState: (state) => {
        setCurrentPage(state.currentPage || 1)
        setSearchName(state.searchName || '')
        setStatusFilter(state.statusFilter || '')
        setSpeciesFilter(state.speciesFilter || '')
      }
    }))
    
    useEffect(() => {
      const fetchCharacters = async () => {
        setIsLoading(true)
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
        } finally {
          setIsLoading(false)
        }
      }
      
      fetchCharacters()
    }, [currentPage, searchName, statusFilter, speciesFilter])

    return(
         <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <h2 ref={charactersRef} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6 sm:mb-8 text-white">Characters</h2>
        
        <div className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchName}
              onChange={(e) => {
                setSearchName(e.target.value)
                setCurrentPage(1)
              }}
              className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded bg-[#181a1b] text-white border border-gray-600 focus:border-[#ffa21a] focus:outline-none"
            />
            
            <select
              value={speciesFilter}
              onChange={(e) => {
                setSpeciesFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded bg-[#181a1b] text-white border border-gray-600 focus:border-[#ffa21a] focus:outline-none min-w-0 sm:min-w-[140px]"
            >
              <option value="">All Species</option>
              <option value="human">Human</option>
              <option value="alien">Alien</option>
              <option value="robot">Robot</option>  
              <option value="animal">Animal</option>
              <option value="humanoid">Humanoid</option>
              <option value="mythological creature">Mythological Creature</option>
              <option value="disease">Disease</option>
              <option value="cronenberg">Cronenberg</option>
              <option value="poopybutthole">Poopybutthol                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          e</option>
              <option value="unknown">Unknown</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded bg-[#181a1b] text-white border border-gray-600 focus:border-[#ffa21a] focus:outline-none min-w-0 sm:min-w-[120px]"
            >
              <option value="">All Status</option>
              <option value="alive">Alive</option>
              <option value="dead">Dead</option>
              <option value="unknown">Unknown</option>
            </select>
            
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {characters.length > 0 ? characters.map(character => (
            <div 
              key={character.id} 
              className="rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 bg-[#181a1b] hover:scale-105 cursor-pointer"
              onClick={() => onCharacterClick(character.id, character.name)}
            >
              <img src={character.image} alt={character.name} className="w-full h-48 sm:h-56 md:h-64 object-cover" />
              
              <div className="p-3 sm:p-4">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 hover:text-[#ffa21a] cursor-pointer truncate">{character.name}</h3>

                <div className="flex items-center mb-2">
                  <span className={`w-3 h-3 rounded-full mr-2 ${
                    character.status === 'Alive' ? 'bg-green-500' :
                    character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'
                  }`}></span>
                  <span className="text-sm sm:text-base text-gray-300">{character.status} - {character.species}</span>
                </div>
                
                <div className="text-xs sm:text-sm text-gray-400 mb-1">
                  <strong>Last known location:</strong>
                  <div className="text-gray-200 hover:text-[#ffa21a] cursor-pointer truncate" title={character.location.name}>{character.location.name}</div>
                </div>
                
                <div className="text-xs sm:text-sm text-gray-400">
                  <strong>First seen in:</strong>
                  <div className="text-gray-200 hover:text-[#ffa21a] cursor-pointer truncate" title={character.origin.name}>{character.origin.name}</div>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full text-center text-white text-lg sm:text-xl py-6 sm:py-8">
              No characters found
            </div>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row justify-center items-center mt-6 sm:mt-8 gap-3 sm:gap-4">
          <button 
            onClick={() => {
              if (currentPage > 1) {
                setCurrentPage(currentPage - 1)
                setTimeout(() => {
                  charactersRef.current?.scrollIntoView({ behavior: 'smooth' })
                }, 100)
              }
            }}
            disabled={currentPage === 1}
            className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base bg-[#ffa21a] text-black font-bold rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff8c00] transition-colors w-full sm:w-auto"
          >
            Previous
          </button>
          
          <span className="text-white font-bold text-sm sm:text-base order-first sm:order-none">
            Page {currentPage} of {totalPages}
          </span>
          
          <button 
            onClick={() => {
              if (currentPage < totalPages) {
                setCurrentPage(currentPage + 1)
                setTimeout(() => {
                  charactersRef.current?.scrollIntoView({ behavior: 'smooth' })
                }, 100)
              }
            }}
            disabled={currentPage === totalPages}
            className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base bg-[#ffa21a] text-black font-bold rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff8c00] transition-colors w-full sm:w-auto"
          >
            Next
          </button>
        </div>
      </div>
    );

})

export default Cards