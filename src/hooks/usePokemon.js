import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchPokemonList, fetchPokemonDetails } from '../api/pokemonApi';

export const usePokemon = () => {
      return useInfiniteQuery({
            queryKey: ['pokemon'],
            queryFn: async ({ pageParam }) => {
                  const listData = await fetchPokemonList({ pageParam });

                  const detailedPokemonData = await Promise.all(
                        listData.results.map((p) => fetchPokemonDetails(p.url))
                  );

                  return {
                        pokemon: detailedPokemonData,
                        nextPage: listData.next ? pageParam + 6 : undefined,
                  };
            },
            initialPageParam: 0,
            getNextPageParam: (lastPage) => lastPage.nextPage,
      });
};