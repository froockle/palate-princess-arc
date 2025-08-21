import { useEffect } from 'react';
import ReviewForm from './ReviewForm';

export default function ReviewModal({ isOpen, onClose, restaurantId, restaurantName }) {
  // Handle escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle clicking outside modal
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div className="bg-white rounded-[20px] w-full max-w-md h-[400px] relative shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Close modal"
        >
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal content */}
        <div className="w-full h-full">
          <div id="modal-title" className="sr-only">
            Review {restaurantName}
          </div>
          <div id="modal-description" className="sr-only">
            Rate your experience at {restaurantName} for ambience, food, and service
          </div>
          
          <ReviewForm
            restaurantId={restaurantId}
            restaurantName={restaurantName}
            onSave={(ratings) => {
              // Optional: Handle save callback
              console.log(`Saved ratings for ${restaurantId}:`, ratings);
            }}
          />
        </div>
      </div>
    </div>
  );
}