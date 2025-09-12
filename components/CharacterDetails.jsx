import { useState, useEffect } from "react";

export default function CharacterDetails({ characterId, onBack }) {
  const [character, setCharacter] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [episodesLoading, setEpisodesLoading] = useState(false);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character/${characterId}`
        );
        const data = await response.json();
        setCharacter(data);
        
        // Fetch episode details
        if (data.episode && data.episode.length > 0) {
          setEpisodesLoading(true);
          const episodeIds = data.episode.map(url => url.split('/').pop()).join(',');
          const episodeResponse = await fetch(
            `https://rickandmortyapi.com/api/episode/${episodeIds}`
          );
          const episodeData = await episodeResponse.json();
          setEpisodes(Array.isArray(episodeData) ? episodeData : [episodeData]);
          setEpisodesLoading(false);
        }
      } catch (error) {
        console.error("Error fetching character:", error);
        setEpisodesLoading(false);
      } finally {
        setLoading(false);
      }
    };

    if (characterId) {
      fetchCharacter();
    }
  }, [characterId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1f2229] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="min-h-screen bg-[#1f2229] flex items-center justify-center">
        <div className="text-white text-xl">Character not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1f2229] py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-[#ffa21a] text-black font-bold rounded hover:bg-[#ff8c00] transition-colors"
        >
          ← Back to Characters
        </button>

        <div className="bg-[#181a1b] rounded-lg overflow-hidden shadow-xl max-w-4xl mx-auto">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>

            <div className="md:w-1/2 p-6 md:p-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
                {character.name}
              </h1>

              <div className="space-y-4">
                <div>
                  <span className="text-gray-400 font-semibold text-sm">
                    Status:
                  </span>
                  <div className="flex items-center mt-1">
                    <span
                      className={`w-3 h-3 rounded-full mr-2 ${
                        character.status === "Alive"
                          ? "bg-green-500"
                          : character.status === "Dead"
                          ? "bg-red-500"
                          : "bg-gray-500"
                      }`}
                    ></span>
                    <span className="text-white text-lg">
                      {character.status}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold text-sm">
                    Species:
                  </span>
                  <p className="text-white text-lg mt-1">{character.species}</p>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold text-sm">
                    Gender:
                  </span>
                  <p className="text-white text-lg mt-1">{character.gender}</p>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold text-sm">
                    Origin:
                  </span>
                  <p className="text-white text-lg mt-1">
                    {character.origin.name}
                  </p>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold text-sm">
                    Last Known Location:
                  </span>
                  <p className="text-white text-lg mt-1">
                    {character.location.name}
                  </p>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold text-sm">
                    Episodes:
                  </span>
                  <p className="text-white text-lg mt-1">
                    {character.episode.length} episodes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Episodes Section */}
        <div className="bg-[#181a1b] rounded-lg shadow-xl max-w-4xl mx-auto mt-6">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-4">Episodes</h2>
            
            {episodesLoading ? (
              <div className="text-center text-gray-400 py-4">Loading episodes...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {episodes.map(episode => (
                  <div key={episode.id} className="bg-[#1f2229] rounded-lg p-4 hover:bg-[#2a2d35] transition-colors">
                    <h3 className="text-white font-semibold text-lg mb-2">{episode.name}</h3>
                    <div className="space-y-1">
                      <p className="text-gray-400 text-sm">
                        <span className="text-[#ffa21a] font-semibold">Episode:</span> {episode.episode}
                      </p>
                      <p className="text-gray-400 text-sm">
                        <span className="text-[#ffa21a] font-semibold">Air Date:</span> {episode.air_date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            </div>
        </div>
      </div>
    </div>
  );
}
