import { useState } from 'react';
import RestaurantCard from './RestaurantCard';
import ReviewModal from './ReviewModal';

// TODO: Replace these with actual Figma images
// Save the Figma images as PNG files in public/images/ folder:
// - posterino-osteria.png (first card with princess eating pasta)  
// - fenwick.png (second card with princess by window with seafood)
// - rafis.png (third card with princess and bread/wine)
const posterinoOsteriaImage = "/images/posterino-osteria.png";
const fenwickImage = "/images/fenwick.png";
const rafisImage = "/images/rafis.png";

const restaurants = [
  {
    id: 'palate-princess-arc-1',
    name: 'Posterino Osteria',
    image: posterinoOsteriaImage
  },
  {
    id: 'palate-princess-arc-2', 
    name: 'Fenwick',
    image: fenwickImage
  },
  {
    id: 'palate-princess-arc-3',
    name: "Rafi's",
    image: rafisImage
  }
];

export default function App() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    restaurantId: null,
    restaurantName: null
  });

  const openModal = (restaurantId, restaurantName) => {
    setModalState({
      isOpen: true,
      restaurantId,
      restaurantName
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      restaurantId: null,
      restaurantName: null
    });
  };
  return (
    <div
      className="bg-[#d2b691] box-border content-stretch flex flex-col gap-9 items-center justify-start px-[30px] py-10 relative size-full min-h-screen"
      data-name="Desktop version"
      data-node-id="1:2"
    >
      <div
        className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center p-[10px] relative shrink-0"
        data-node-id="1:4"
      >
        <div
          className="font-times font-bold leading-[0] not-italic relative shrink-0 text-[#1e1e1e] text-[28px] md:text-[48px] text-center md:text-nowrap"
          data-node-id="1:7"
        >
          <p className="block leading-[normal] md:whitespace-pre">THE PALATE PRINCESS ARC</p>
        </div>
      </div>
      <div
        className="box-border content-start flex flex-col md:flex-row md:flex-wrap gap-10 md:h-[424px] items-center justify-center overflow-clip px-4 md:px-[69px] py-[33px] relative shrink-0 w-full"
        data-node-id="1:3"
      >
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            id={restaurant.id}
            name={restaurant.name}
            image={restaurant.image}
            onOpenModal={() => openModal(restaurant.id, restaurant.name)}
          />
        ))}
      </div>

      <ReviewModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        restaurantId={modalState.restaurantId}
        restaurantName={modalState.restaurantName}
      />
    </div>
  );
}