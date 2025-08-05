import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'pokemonCollection';

export const useCollection = () => {
      const [collection, setCollection] = useState(() => {
            try {
                  const storedCollection = localStorage.getItem(STORAGE_KEY);
                  return storedCollection ? JSON.parse(storedCollection) : [];
            } catch (error) {
                  console.error("Could not parse collection from localStorage", error);
                  return [];
            }
      });

      useEffect(() => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
      }, [collection]);

      const addPokemon = useCallback((pokemon) => {
            setCollection((prevCollection) => {
                  if (prevCollection.find((p) => p.id === pokemon.id)) {
                        alert(`${pokemon.name} is already in your collection!`);
                        return prevCollection;
                  }
                  return [...prevCollection, pokemon];
            });
      }, []);

      const removePokemon = useCallback((pokemonId) => {
            setCollection((prevCollection) =>
                  prevCollection.filter((p) => p.id !== pokemonId)
            );
      }, []);

      return { collection, addPokemon, removePokemon, setCollection };
};