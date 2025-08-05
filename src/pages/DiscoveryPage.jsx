import React, { useRef, useCallback } from 'react';
import { usePokemon } from '../hooks/usePokemon';
import { useCollection } from '../hooks/useCollection';
import PokemonCard from '../components/PokemonCard';
import Loader from '../components/Loader';

const DiscoveryPage = () => {
      const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, error } = usePokemon();
      const { addPokemon } = useCollection();

      const observer = useRef();

      const lastPokemonElementRef = useCallback(
            (node) => {
                  if (isLoading) return;
                  if (observer.current) observer.current.disconnect();

                  observer.current = new IntersectionObserver((entries) => {
                        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                              fetchNextPage();
                        }
                  });

                  if (node) observer.current.observe(node);
            },
            [isLoading, hasNextPage, fetchNextPage, isFetchingNextPage]
      );

      if (isLoading) return <Loader />;
      if (error) return <div>An error occurred: {error.message}</div>;

      return (
            <div className="discovery-page">
                  <h1>Discover Pokémon</h1>
                  <div className="pokemon-list">
                        {data.pages.map((page, i) => (
                              <React.Fragment key={i}>
                                    {page.pokemon.map((pokemon, index) => {
                                          if (data.pages.length === i + 1 && index === page.pokemon.length - 1) {
                                                return (
                                                      <div ref={lastPokemonElementRef} key={pokemon.id}>
                                                            <PokemonCard pokemon={pokemon} onAddToCollection={addPokemon} />
                                                      </div>
                                                );
                                          }
                                          return <PokemonCard key={pokemon.id} pokemon={pokemon} onAddToCollection={addPokemon} />;
                                    })}
                              </React.Fragment>
                        ))}
                  </div>
                  {isFetchingNextPage && <Loader />}
                  {!hasNextPage && <p className="end-of-list">You've seen them all!</p>}
            </div>
      );
};

export default DiscoveryPage;