import React from 'react';
import { useCollection } from '../hooks/useCollection';
import CollectionList from '../components/CollectionList';
import './CollectionPage.css';

const CollectionPage = () => {
      const { collection, setCollection, removePokemon } = useCollection();

      return (
            <div className="collection-page">
                  <h1>My Collection</h1>
                  {collection.length === 0 ? (
                        <p>Your collection is empty. Go discover some Pokémon!</p>
                  ) : (
                        <CollectionList
                              collection={collection}
                              setCollection={setCollection}
                              removePokemon={removePokemon}
                        />
                  )}
            </div>
      );
};

export default CollectionPage;