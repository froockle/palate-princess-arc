-- Create reviews table in Supabase
-- Run this SQL in your Supabase SQL editor (https://supabase.com/dashboard -> SQL Editor)

CREATE TABLE reviews (
  id BIGSERIAL PRIMARY KEY,
  restaurant_id VARCHAR(255) NOT NULL,
  restaurant_name VARCHAR(255) NOT NULL,
  ambience INTEGER CHECK (ambience >= 0 AND ambience <= 100) NOT NULL,
  food INTEGER CHECK (food >= 0 AND food <= 100) NOT NULL,
  service INTEGER CHECK (service >= 0 AND service <= 100) NOT NULL,
  overall_rating INTEGER GENERATED ALWAYS AS (ROUND((ambience + food + service) / 3.0)) STORED,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on restaurant_id for faster queries
CREATE INDEX idx_reviews_restaurant_id ON reviews(restaurant_id);

-- Enable Row Level Security (RLS)
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read and insert reviews
-- You can modify this based on your authentication requirements
CREATE POLICY "Anyone can read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Anyone can insert reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update reviews" ON reviews FOR UPDATE USING (true);