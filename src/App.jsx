import { useState } from "react";
import data from "./components/players.json";

function App() {

  const [search, setSearch] = useState("");

  const filteredPlayers = data.players.filter((player) =>
    player.name.toLowerCase().includes(search.toLowerCase()) ||
    player.country.toLowerCase().includes(search.toLowerCase()) ||
    player.role.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-black text-white p-6">

      {/* Heading */}

      <h1 className="text-5xl font-bold text-center mb-10 text-yellow-400">
        🏏 Cricket Search App
      </h1>

      {/* Search Bar */}

      <div className="flex justify-center mb-10 ">

        <input
          type="text"
          placeholder="Search by player, country, role..."
          className="w-full md:w-1/2 p-4 rounded-xl text-black text-lg shadow-lg outline-none border-4 border-yellow-400"
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* No Result */}

      {search && filteredPlayers.length === 0 && (

        <h2 className="text-center text-red-400 text-2xl">
          No Player Found 😢
        </h2>

      )}

      {/* Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {search && filteredPlayers.map((player) => (

          <div
            key={player.id}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >

            {/* Image */}

            <img
              src={player.image}
              alt={player.name}
              className="w-full h-80 object-cover"
            />

            {/* Content */}

            <div className="p-5">

              <h2 className="text-3xl font-bold text-yellow-400 mb-2">
                {player.name}
              </h2>

              <p className="text-lg mb-1">
                🌍 {player.country}
              </p>

              <p className="text-lg mb-3">
                🏏 {player.role}
              </p>

              <p className="text-gray-300">
                {player.biography}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;