import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async ({ pageParam = 0 }) => {
      const response = await axios.get(`${BASE_URL}/pokemon`, {
            params: {
                  limit: 6,
                  offset: pageParam,
            },
      });
      return response.data;
};

export const fetchPokemonDetails = async (url) => {
      const response = await axios.get(url);
      return response.data;
};