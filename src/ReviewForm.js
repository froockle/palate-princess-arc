import { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import { supabase } from './supabaseClient';

export default function ReviewForm({ restaurantId, restaurantName, onSave }) {
  const [ratings, setRatings] = useState({
    ambience: 0,
    food: 0,
    service: 0
  });
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  // Load saved ratings from sessionStorage on component mount
  useEffect(() => {
    const savedReviews = sessionStorage.getItem('restaurantReviews');
    if (savedReviews) {
      const reviews = JSON.parse(savedReviews);
      if (reviews[restaurantId]) {
        setRatings(reviews[restaurantId]);
      }
    }
  }, [restaurantId]);

  // Save to Supabase and sessionStorage whenever ratings change
  useEffect(() => {
    const saveReview = async () => {
      // Only save if ratings are not all zero (to avoid saving empty reviews)
      if (ratings.ambience === 0 && ratings.food === 0 && ratings.service === 0) {
        return;
      }

      setIsLoading(true);
      setSaveStatus(null);

      try {
        // Debug: Check environment variables
        console.log('Supabase URL:', process.env.REACT_APP_SUPABASE_URL);
        console.log('Supabase Key exists:', !!process.env.REACT_APP_SUPABASE_ANON_KEY);
        
        // Check if review already exists
        const { data: existingReview } = await supabase
          .from('reviews')
          .select('id')
          .eq('restaurant_id', restaurantId)
          .single();

        let data, error;
        
        if (existingReview) {
          // Update existing review
          const result = await supabase
            .from('reviews')
            .update({
              restaurant_name: restaurantName,
              ambience: ratings.ambience,
              food: ratings.food,
              service: ratings.service,
              updated_at: new Date().toISOString()
            })
            .eq('restaurant_id', restaurantId)
            .select();
          data = result.data;
          error = result.error;
        } else {
          // Insert new review
          const result = await supabase
            .from('reviews')
            .insert({
              restaurant_id: restaurantId,
              restaurant_name: restaurantName,
              ambience: ratings.ambience,
              food: ratings.food,
              service: ratings.service
            })
            .select();
          data = result.data;
          error = result.error;
        }

        if (error) {
          console.error('Supabase Error Details:', {
            error,
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint
          });
          setSaveStatus('error');
        } else {
          console.log('Successfully saved to Supabase:', data);
          setSaveStatus('success');
          // Clear success message after 2 seconds
          setTimeout(() => setSaveStatus(null), 2000);
        }

        // Still save to sessionStorage as backup
        const savedReviews = sessionStorage.getItem('restaurantReviews');
        const reviews = savedReviews ? JSON.parse(savedReviews) : {};
        reviews[restaurantId] = ratings;
        sessionStorage.setItem('restaurantReviews', JSON.stringify(reviews));

        if (onSave) {
          onSave(ratings);
        }
      } catch (error) {
        console.error('Error saving review:', error);
        setSaveStatus('error');
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce the save operation to avoid too many calls
    const timeoutId = setTimeout(saveReview, 1000);
    return () => clearTimeout(timeoutId);
  }, [ratings, restaurantId, restaurantName, onSave]);

  const handleRatingChange = (category, value) => {
    setRatings(prev => ({
      ...prev,
      [category]: value
    }));
  };

  return (
    <div className="w-full h-full bg-[#d2b691] rounded-[20px] p-6 flex flex-col justify-center space-y-6">
      <div className="text-center mb-4">
        <h2 className="font-times font-bold text-[#1e1e1e] text-2xl mb-4 uppercase tracking-wide">{restaurantName}</h2>
        <p className="text-[#1e1e1e] text-sm opacity-80">Palate Princess' Critique</p>
      </div>
      
      <div className="space-y-6">
        <ProgressBar
          label="AMBIENCE"
          value={ratings.ambience}
          onChange={(value) => handleRatingChange('ambience', value)}
        />
        
        <ProgressBar
          label="FOOD"
          value={ratings.food}
          onChange={(value) => handleRatingChange('food', value)}
        />
        
        <ProgressBar
          label="SERVICE"
          value={ratings.service}
          onChange={(value) => handleRatingChange('service', value)}
        />
      </div>
      
      <div className="mt-6 text-center space-y-2">
        <div className="text-[#1e1e1e] text-sm opacity-70">
          Overall Rating: {Math.round((ratings.ambience + ratings.food + ratings.service) / 3)}%
        </div>
        
        {/* Save status indicator */}
        {isLoading && (
          <div className="text-[#1e1e1e] text-xs opacity-60">
            Saving...
          </div>
        )}
        {saveStatus === 'success' && (
          <div className="text-green-700 text-xs">
            ✓ Saved to database
          </div>
        )}
        {saveStatus === 'error' && (
          <div className="text-red-700 text-xs">
            ✗ Failed to save
          </div>
        )}
      </div>
    </div>
  );
}