-- Expanded with complete sample data for 5 fields with availability slots and charges

-- Insert sample fields
INSERT INTO public.fields (name, description, location, surface_type, capacity, price_per_hour, amenities) 
VALUES 
  (
    'Downtown Soccer Complex',
    'Premium 11-a-side field with professional lighting and locker rooms',
    '123 Main Street, Downtown',
    'artificial_grass',
    22,
    75.00,
    ARRAY['Lighting', 'Locker Rooms', 'Parking', 'Refreshments', 'WiFi']
  ),
  (
    'Riverside Futsal Arena',
    'Indoor 5-a-side futsal court with climate control',
    '456 Park Avenue, Riverside',
    'wooden_floor',
    10,
    45.00,
    ARRAY['Indoor', 'Air Conditioning', 'Scoreboard', 'Equipment Rental']
  ),
  (
    'Green Valley Sports Hub',
    'Outdoor grass field with excellent drainage',
    '789 Valley Road, Green Valley',
    'natural_grass',
    22,
    55.00,
    ARRAY['Seating', 'Parking', 'Canteen', 'Medical Aid', 'Equipment Storage']
  ),
  (
    'Urban Elite Pitch',
    'Modern synthetic field with LED floodlights',
    '321 Tech Boulevard, Downtown',
    'synthetic_grass',
    22,
    90.00,
    ARRAY['LED Lighting', 'VIP Lounge', 'Parking', 'Premium Facilities', 'Catering']
  ),
  (
    'Community Sports Field',
    'Community-friendly grass field with basic facilities',
    '654 Community Lane, Suburb',
    'natural_grass',
    22,
    35.00,
    ARRAY['Parking', 'Restrooms', 'Canteen']
  );

-- Insert availability slots (Monday=0 to Sunday=6, times in 24h format)
INSERT INTO public.availability_slots (field_id, day_of_week, start_time, end_time, is_available) 
VALUES
  -- Downtown Soccer Complex (Monday-Friday 6AM-10PM, Sat-Sun 8AM-11:59PM)
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 0, '06:00', '22:00', true),
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 1, '06:00', '22:00', true),
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 2, '06:00', '22:00', true),
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 3, '06:00', '22:00', true),
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 4, '06:00', '22:00', true),
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 5, '08:00', '23:59', true),
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 6, '08:00', '23:59', true),
  
  -- Riverside Futsal Arena
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 0, '07:00', '21:00', true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 1, '07:00', '21:00', true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 2, '07:00', '21:00', true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 3, '07:00', '21:00', true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 4, '07:00', '21:00', true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 5, '09:00', '23:00', true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 6, '09:00', '23:00', true),
  
  -- Green Valley Sports Hub
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 0, '06:00', '20:00', true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 1, '06:00', '20:00', true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 2, '06:00', '20:00', true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 3, '06:00', '20:00', true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 4, '06:00', '20:00', true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 5, '08:00', '22:00', true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 6, '08:00', '22:00', true),
  
  -- Urban Elite Pitch
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 0, '07:00', '23:00', true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 1, '07:00', '23:00', true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 2, '07:00', '23:00', true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 3, '07:00', '23:00', true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 4, '07:00', '23:00', true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 5, '08:00', '23:59', true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 6, '08:00', '23:59', true),
  
  -- Community Sports Field
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 0, '06:00', '19:00', true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 1, '06:00', '19:00', true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 2, '06:00', '19:00', true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 3, '06:00', '19:00', true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 4, '06:00', '19:00', true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 5, '07:00', '20:00', true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 6, '07:00', '20:00', true);

-- Insert sample charges with VALID charge_type values (hourly, peak_hours, discount)
INSERT INTO public.charges (field_id, charge_type, description, amount, active) 
VALUES
  ((SELECT id FROM fields WHERE name = 'Downtown Soccer Complex' LIMIT 1), 'peak_hours', 'Peak hour surcharge (6PM-9PM Fri-Sun)', 15.00, true),
  ((SELECT id FROM fields WHERE name = 'Riverside Futsal Arena' LIMIT 1), 'hourly', 'Weekend booking rate', 55.00, true),
  ((SELECT id FROM fields WHERE name = 'Green Valley Sports Hub' LIMIT 1), 'discount', 'Monthly membership discount', 10.00, true),
  ((SELECT id FROM fields WHERE name = 'Urban Elite Pitch' LIMIT 1), 'discount', 'Discount for 4+ consecutive hours', 25.00, true),
  ((SELECT id FROM fields WHERE name = 'Community Sports Field' LIMIT 1), 'hourly', 'Post-match field cleaning (optional)', 20.00, true);
