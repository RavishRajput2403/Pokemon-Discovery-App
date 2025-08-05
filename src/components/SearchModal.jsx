// src/components/SearchModal.jsx
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchPokemonDetails } from '../api/pokemonApi';
import { useCollection } from '../hooks/useCollection';
import PokemonCard from './PokemonCard';
import Loader from './Loader';
import './SearchModal.css';

const searchPokemonByName = async (name) => {
      const formattedName = name.toLowerCase().trim();
      if (!formattedName) return null; 
      const url = `https://pokeapi.co/api/v2/pokemon/${formattedName}`;
      return fetchPokemonDetails(url);
};

const SearchModal = ({ isOpen, onClose }) => {
      const [inputValue, setInputValue] = useState('');
      const [searchTerm, setSearchTerm] = useState('');

      const { addPokemon } = useCollection();

      const { data, isLoading, isError, error } = useQuery({
            queryKey: ['pokemonSearch', searchTerm],
            queryFn: () => searchPokemonByName(searchTerm),
            enabled: !!searchTerm,
            retry: false,
      });

      const handleSearch = (e) => {
            e.preventDefault();
            setSearchTerm(inputValue);
      };
      if (!isOpen) {
            return null;
      }

      return (
            <div className="search-modal-overlay" onClick={onClose}>
                  <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-button" onClick={onClose}>&times;</button>
                        <h2>Search for a Pokémon</h2>
                        <form onSubmit={handleSearch} className="search-form">
                              <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="e.g., Pikachu or 25"
                                    autoFocus
                              />
                              <button type="submit">Search</button>
                        </form>

                        <div className="search-results">
                              {isLoading && <Loader />}
                              {isError && (
                                    <p className="error-message">
                                          Pokémon not found. Please check the name or number and try again.
                                    </p>
                              )}
                              {data && (
                                    <PokemonCard pokemon={data} onAddToCollection={addPokemon} />
                              )}
                        </div>
                  </div>
            </div>
      );
};

export default SearchModal;