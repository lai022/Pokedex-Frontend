"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "./api/api";
import { Pokemon } from "./model/pokemon";
import SearchBar from "./components/SearchBar";
import LoadMoreButton from "./components/LoadMoreButton";
import PokemonCard from "./components/PokemonCard";

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const fetchPokemons = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}?page=${page}&limit=${limit}`);
      setPokemons((prev) => [...prev, ...res.data]);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPokemons();
  }, [page]);

  const handleSearch = () => {
    setQuery(search);
  };

  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container-fluid">
      <div className="row m-0 p-3">
        <div className="col-md-9">
          <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner rounded">
              <div className="carousel-item active">
                <img src="https://picsum.photos/1200/300" className="d-block w-100" />
              </div>
              <div className="carousel-item">
                <img src="https://picsum.photos/1201/300" className="d-block w-100" />
              </div>
              <div className="carousel-item">
                <img src="https://picsum.photos/1202/300" className="d-block w-100" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 d-flex flex-column gap-3">
          <img src="https://picsum.photos/400/145" className="img-fluid rounded" />
          <img src="https://picsum.photos/400/145?2" className="img-fluid rounded" />
        </div>
      </div>

    
      <div className="row m-0">
        
        <div className="col-md-2 d-flex flex-column p-3 position-sticky top-0" style={{ height: "50vh" }}>
          <img 
          src="https://picsum.photos/200/500" 
          className="rounded" 
          style={{ height: "100%", width: "100%", objectFit: "cover" }}/>
        </div>

        <div className="col-md-7 p-3 d-flex flex-column p-3">
          
          <SearchBar
            search={search} 
            setSearch={setSearch} 
            handleSearch={handleSearch} 
          />

          <div className="row">
            {filteredPokemons.map((p, index) => (
              <PokemonCard
                key={index}
                name={p.name}
                image={p.image}
                types={p.types}
              />
            ))}
          </div>

          <LoadMoreButton 
            loading={loading} 
            onClick={() => setPage(prev => prev + 1)} 
          />
        </div>

        <div className="col-md-3 d-flex flex-column p-3 position-sticky top-0" style={{ height: "50vh" }}>
          <img 
          src="https://picsum.photos/200/500?2" 
          className="rounded" 
          style={{ height: "100%", width: "100%", objectFit: "cover" }}/>
        </div>
      </div>
    </div>
  );
}
