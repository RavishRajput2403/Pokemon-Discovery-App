import React from 'react';
import {
      DndContext,
      closestCenter,
      KeyboardSensor,
      PointerSensor,
      useSensor,
      useSensors,
} from '@dnd-kit/core';
import {
      arrayMove,
      SortableContext,
      sortableKeyboardCoordinates,
      verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import PokemonCard from './PokemonCard';

function SortableItem({ pokemon, onRemove }) {
      const {
            attributes,
            listeners,
            setNodeRef,
            transform,
            transition,
      } = useSortable({ id: pokemon.id });

      const style = {
            transform: CSS.Transform.toString(transform),
            transition,
            touchAction: 'none',
      };

      return (
            <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
                  <PokemonCard
                        pokemon={pokemon}
                        inCollection={true}
                        onRemoveFromCollection={onRemove}
                  />
            </div>
      );
}

const CollectionList = ({ collection, setCollection, removePokemon }) => {
      const sensors = useSensors(
            useSensor(PointerSensor),
            useSensor(KeyboardSensor, {
                  coordinateGetter: sortableKeyboardCoordinates,
            })
      );
      if (!Array.isArray(collection)) {
            console.error("CollectionList received a non-array prop for 'collection'");
            return null;
      }
      function handleDragEnd(event) {
            const { active, over } = event;
            if (over && active.id !== over.id) {
                  const oldIndex = collection.findIndex((p) => p.id === active.id);
                  const newIndex = collection.findIndex((p) => p.id === over.id);
                  setCollection((currentCollection) => {
                        return arrayMove(currentCollection, oldIndex, newIndex);
                  });
            }
      }

      return (
            <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
            >
                  <SortableContext items={collection.map(p => p.id)} strategy={verticalListSortingStrategy}>
                        <div className="collection-grid">
                              {collection.map(pokemon => (
                                    <SortableItem
                                          key={pokemon.id}
                                          pokemon={pokemon}
                                          onRemove={removePokemon}
                                    />
                              ))}
                        </div>
                  </SortableContext>
            </DndContext>
      );
};

export default CollectionList;