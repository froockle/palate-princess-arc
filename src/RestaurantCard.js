import { useState, useRef, useEffect } from 'react';
import ReviewForm from './ReviewForm';

export default function RestaurantCard({ 
  id, 
  name, 
  image, 
  onOpenModal 
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true); // Default to desktop to prevent initial flip
  const cardRef = useRef(null);
  const startXRef = useRef(0);
  const currentRotationRef = useRef(0);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Desktop hover handlers
  const handleMouseEnter = () => {
    if (isDesktop) {
      setIsFlipped(true);
    }
  };

  const handleMouseLeave = () => {
    if (isDesktop) {
      setIsFlipped(false);
    }
  };

  // Click handler - opens modal when card is flipped (desktop) or anytime (mobile)
  const handleClick = () => {
    if (!isDesktop || isFlipped) {
      onOpenModal();
    }
  };

  // Touch handlers for mobile swipe rotation
  const handleTouchStart = (e) => {
    if (isDesktop) return; // Only on mobile
    
    setIsDragging(true);
    startXRef.current = e.touches[0].clientX;
    currentRotationRef.current = rotation;
    
    // Add touch feedback
    cardRef.current.style.transform = `rotateY(${rotation}deg) scale(0.98)`;
  };

  const handleTouchMove = (e) => {
    if (!isDragging || isDesktop) return;
    
    e.preventDefault(); // Prevent scrolling
    const currentX = e.touches[0].clientX;
    const deltaX = currentX - startXRef.current;
    
    // Convert drag distance to rotation (adjust sensitivity)
    const newRotation = currentRotationRef.current + (deltaX * 0.5);
    setRotation(newRotation);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    
    setIsDragging(false);
    
    // Remove touch feedback scale
    if (cardRef.current) {
      cardRef.current.style.transform = `rotateY(${rotation}deg) scale(1)`;
    }
  };

  // Add global touch end listener to handle touch release outside card
  useEffect(() => {
    const handleGlobalTouchEnd = () => {
      if (isDragging) {
        handleTouchEnd();
      }
    };

    document.addEventListener('touchend', handleGlobalTouchEnd);
    return () => document.removeEventListener('touchend', handleGlobalTouchEnd);
  }, [isDragging]);

  return (
    <div 
      className="h-[354px] relative shrink-0 w-[236px] cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        className="relative w-full h-full transition-transform duration-300 ease-out preserve-3d"
        style={{
          transformStyle: 'preserve-3d',
          transform: isDesktop 
            ? `rotateY(${isFlipped ? 180 : 0}deg)` 
            : `rotateY(${rotation}deg)`
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="button"
        tabIndex={0}
        aria-label={`${name} restaurant card - click to review`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        {/* Front side - Restaurant image */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden rounded-[20px]"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)'
          }}
        >
          <div className="h-[354px] overflow-clip relative w-[236px] rounded-[20px]">
            <div
              className="absolute bg-center bg-cover bg-no-repeat h-[354px] left-0 top-0 w-[236px] rounded-[20px]"
              style={{ backgroundImage: `url('${image}')` }}
              aria-label={`${name} restaurant image`}
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute border-2 border-[#000000] border-solid inset-0 pointer-events-none rounded-[20px]"
          />
        </div>

        {/* Back side - Review form */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden rounded-[20px]"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="w-full h-full rounded-[20px] overflow-hidden">
            <ReviewForm restaurantId={id} />
          </div>
          <div
            aria-hidden="true"
            className="absolute border-2 border-[#000000] border-solid inset-0 pointer-events-none rounded-[20px]"
          />
        </div>
      </div>
    </div>
  );
}