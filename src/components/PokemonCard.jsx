import React from 'react';
import './PokemonCard.css';

const PokemonCard = ({ pokemon, onAddToCollection, onRemoveFromCollection, inCollection }) => {
      const getStat = (name) => pokemon.stats.find(stat => stat.stat.name === name)?.base_stat || 0;
      const stat_hp = getStat('hp');
      const stat_attack = getStat('attack');
      const stat_defense = getStat('defense');
      const max_stat = 150;

      return (
            <div className="pokemon-card">
                  <div className="pokemon-image-wrapper">
                        <img src={pokemon.sprites.front_default} alt={pokemon.name} className="pokemon-image" />
                  </div>
                  <h3 className="pokemon-name">{pokemon.name}</h3>
                  <div className="pokemon-types">
                        {pokemon.types.map(typeInfo => (
                              <span key={typeInfo.type.name} className={`type-badge type-${typeInfo.type.name}`}>
                                    {typeInfo.type.name}
                              </span>
                        ))}
                  </div>
                  <div className="pokemon-stats">
                        <div className="stat-item">
                              <span className="stat-name">HP</span>
                              <div className="stat-bar">
                                    <div className="stat-bar-fill" style={{ width: `${(stat_hp / max_stat) * 100}%` }}></div>
                              </div>
                        </div>
                        <div className="stat-item">
                              <span className="stat-name">ATK</span>
                              <div className="stat-bar">
                                    <div className="stat-bar-fill" style={{ width: `${(stat_attack / max_stat) * 100}%` }}></div>
                              </div>
                        </div>
                        <div className="stat-item">
                              <span className="stat-name">DEF</span>
                              <div className="stat-bar">
                                    <div className="stat-bar-fill" style={{ width: `${(stat_defense / max_stat) * 100}%` }}></div>
                              </div>
                        </div>
                  </div>
                  {inCollection ? (
                        <button onClick={() => onRemoveFromCollection(pokemon.id)} className="remove-button">
                              &times;
                        </button>
                  ) : (
                        <button onClick={() => onAddToCollection(pokemon)} className="add-button">
                              +
                        </button>
                  )}
            </div>
      );
};

export default PokemonCard;