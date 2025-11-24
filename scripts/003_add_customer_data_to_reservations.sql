-- Add customer data fields to reservations table
ALTER TABLE public.reservations
ADD COLUMN IF NOT EXISTS customer_full_name TEXT,
ADD COLUMN IF NOT EXISTS customer_email TEXT,
ADD COLUMN IF NOT EXISTS customer_phone TEXT;

-- Create index for customer email lookups
CREATE INDEX IF NOT EXISTS idx_reservations_customer_email ON public.reservations(customer_email);
