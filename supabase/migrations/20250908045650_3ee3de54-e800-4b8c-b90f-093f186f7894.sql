-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  address TEXT,
  pincode TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create profiles policies
CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = user_id);

-- Create products table
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  unit TEXT NOT NULL DEFAULT 'kg',
  description TEXT,
  image_url TEXT,
  available_quantity INTEGER NOT NULL DEFAULT 0,
  location TEXT,
  seller_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Products policies
CREATE POLICY "Products are viewable by everyone" 
ON public.products FOR SELECT 
USING (true);

CREATE POLICY "Users can insert their own products" 
ON public.products FOR INSERT 
WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Users can update their own products" 
ON public.products FOR UPDATE 
USING (auth.uid() = seller_id);

-- Create orders table
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id),
  seller_id UUID NOT NULL REFERENCES auth.users(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  delivery_address TEXT NOT NULL,
  pincode TEXT NOT NULL,
  phone TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'processing' CHECK (status IN ('processing', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled')),
  estimated_delivery TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Orders policies
CREATE POLICY "Users can view their own orders" 
ON public.orders FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Sellers can view their orders" 
ON public.orders FOR SELECT 
USING (auth.uid() = seller_id);

CREATE POLICY "Users can insert their own orders" 
ON public.orders FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Sellers can update their orders" 
ON public.orders FOR UPDATE 
USING (auth.uid() = seller_id);

-- Create courses table
CREATE TABLE public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  duration TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  video_url TEXT,
  youtube_playlist TEXT,
  syllabus TEXT[],
  schedule TEXT NOT NULL DEFAULT 'Self-paced',
  certification TEXT,
  instructor_name TEXT,
  instructor_bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- Courses policies
CREATE POLICY "Courses are viewable by everyone" 
ON public.courses FOR SELECT 
USING (true);

-- Create course enrollments table
CREATE TABLE public.course_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  enrollment_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  payment_method TEXT NOT NULL,
  amount_paid DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, course_id)
);

ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;

-- Course enrollments policies
CREATE POLICY "Users can view their own enrollments" 
ON public.course_enrollments FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own enrollments" 
ON public.course_enrollments FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
  is_read BOOLEAN DEFAULT false,
  related_order_id UUID REFERENCES public.orders(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Notifications policies
CREATE POLICY "Users can view their own notifications" 
ON public.notifications FOR SELECT 
USING (auth.uid() = user_id);

-- Create APMC prices table for real-time price updates
CREATE TABLE public.apmc_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  commodity TEXT NOT NULL,
  market TEXT NOT NULL,
  state TEXT NOT NULL,
  min_price DECIMAL(10,2) NOT NULL,
  max_price DECIMAL(10,2) NOT NULL,
  modal_price DECIMAL(10,2) NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(commodity, market, date)
);

ALTER TABLE public.apmc_prices ENABLE ROW LEVEL SECURITY;

-- APMC prices policies
CREATE POLICY "APMC prices are viewable by everyone" 
ON public.apmc_prices FOR SELECT 
USING (true);

-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, first_name, last_name)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user profile creation
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
  BEFORE UPDATE ON public.courses
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_course_enrollments_updated_at
  BEFORE UPDATE ON public.course_enrollments
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable real-time for all tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE public.apmc_prices;
ALTER PUBLICATION supabase_realtime ADD TABLE public.course_enrollments;

-- Set replica identity for real-time updates
ALTER TABLE public.orders REPLICA IDENTITY FULL;
ALTER TABLE public.notifications REPLICA IDENTITY FULL;
ALTER TABLE public.apmc_prices REPLICA IDENTITY FULL;
ALTER TABLE public.course_enrollments REPLICA IDENTITY FULL;

-- Insert sample course data with real agricultural content and YouTube videos
INSERT INTO public.courses (title, description, duration, price, image_url, video_url, youtube_playlist, syllabus, schedule, certification, instructor_name, instructor_bio) VALUES
('Organic Farming Mastery', 'Learn comprehensive organic farming techniques from soil preparation to harvest. This course covers everything you need to know about sustainable agriculture practices.', '3 months', 5000, 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/watch?v=h9GJnDCVhVo', 'PLp9G0V8rNVIx3M_2xJnJjOGJxJKr-0Lzz', ARRAY['Introduction to Organic Farming', 'Soil Health Management', 'Composting Techniques', 'Natural Pest Control', 'Crop Rotation Systems', 'Organic Certification Process'], 'Self-paced', 'Certificate in Organic Agriculture', 'Dr. Rajesh Kumar', 'Agricultural scientist with 15+ years experience in organic farming'),

('Smart Irrigation Systems', 'Master water-efficient irrigation technologies including drip irrigation, sprinkler systems, and smart sensors for optimal water management.', '2 months', 3500, 'https://images.unsplash.com/photo-1439127989242-c3749a012eac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/watch?v=QC-KVFSBAqY', 'PLp9G0V8rNVIyM_3xKnKkPHKxJKr-1Maa', ARRAY['Water Management Principles', 'Drip Irrigation Design', 'Sprinkler System Installation', 'Soil Moisture Monitoring', 'Automated Irrigation Control', 'Water Conservation Strategies'], 'Live', 'Certificate in Irrigation Technology', 'Eng. Priya Sharma', 'Irrigation engineer specializing in precision agriculture'),

('Digital Agriculture & IoT', 'Explore cutting-edge agricultural technologies including IoT sensors, data analytics, and precision farming techniques for modern agriculture.', '4 months', 8500, 'https://images.unsplash.com/photo-1586528116493-ce4c9d733638?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/watch?v=xr8nNf0ly8k', 'PLp9G0V8rNVIz4M_4xLnLkQHLxJKr-2Nbb', ARRAY['Introduction to AgriTech', 'IoT Sensors in Agriculture', 'Data Collection & Analysis', 'Drone Applications', 'GPS & GIS in Farming', 'AI in Agriculture', 'Farm Management Software'], 'Live', 'Professional Certificate in Digital Agriculture', 'Dr. Amit Patel', 'Computer scientist turned agricultural technologist'),

('Crop Disease Management', 'Comprehensive training on identifying, preventing, and treating crop diseases using integrated pest management approaches.', '3 months', 4500, 'https://images.unsplash.com/photo-1514199771599-930c59b075c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/watch?v=dNIz7Fg3mpE', 'PLp9G0V8rNVIy5M_5xMnMkRHMxJKr-3Occ', ARRAY['Plant Pathology Basics', 'Disease Identification', 'Biological Control Methods', 'Chemical Control Strategies', 'Integrated Pest Management', 'Resistance Breeding', 'Field Monitoring Techniques'], 'Self-paced', 'Certificate in Plant Protection', 'Dr. Meera Singh', 'Plant pathologist with expertise in sustainable crop protection'),

('Dairy Farming Excellence', 'Complete guide to modern dairy farming including animal husbandry, nutrition, breeding, and dairy processing techniques.', '5 months', 6500, 'https://images.unsplash.com/photo-1500595046743-cd271d694e30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/watch?v=P7QbdJjl5Wc', 'PLp9G0V8rNVIz6M_6xNnNkSHNxJKr-4Pdd', ARRAY['Dairy Farm Planning', 'Animal Nutrition', 'Breeding Management', 'Health Management', 'Milking Systems', 'Milk Processing', 'Farm Economics'], 'Live', 'Professional Diploma in Dairy Technology', 'Dr. Suresh Yadav', 'Veterinarian and dairy technology expert'),

('Sustainable Agriculture Practices', 'Learn environmentally friendly farming methods that promote biodiversity while maintaining profitable yields.', '6 months', 7000, 'https://images.unsplash.com/photo-1625246333195-78d73c5207fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://www.youtube.com/watch?v=vGyuPyHTOWQ', 'PLp9G0V8rNVIy7M_7xOnOkTHOxJKr-5Qee', ARRAY['Sustainable Farming Principles', 'Biodiversity Conservation', 'Agroecology Systems', 'Carbon Farming', 'Renewable Energy in Agriculture', 'Waste Management', 'Certification Programs'], 'Live', 'Certificate in Sustainable Agriculture', 'Prof. Anita Desai', 'Environmental scientist and sustainable agriculture researcher');

-- Insert sample APMC price data
INSERT INTO public.apmc_prices (commodity, market, state, min_price, max_price, modal_price, date) VALUES
('Wheat', 'Kota', 'Rajasthan', 2180, 2220, 2200, CURRENT_DATE),
('Rice', 'Karnal', 'Haryana', 2800, 2900, 2850, CURRENT_DATE),
('Maize', 'Davangere', 'Karnataka', 1950, 2050, 2000, CURRENT_DATE),
('Soybean', 'Indore', 'Madhya Pradesh', 4200, 4400, 4300, CURRENT_DATE),
('Cotton', 'Adilabad', 'Telangana', 5800, 6200, 6000, CURRENT_DATE),
('Sugarcane', 'Muzaffarnagar', 'Uttar Pradesh', 320, 340, 330, CURRENT_DATE),
('Onion', 'Lasalgaon', 'Maharashtra', 2500, 3000, 2750, CURRENT_DATE),
('Potato', 'Agra', 'Uttar Pradesh', 1200, 1400, 1300, CURRENT_DATE),
('Tomato', 'Bangalore', 'Karnataka', 1800, 2200, 2000, CURRENT_DATE),
('Groundnut', 'Rajkot', 'Gujarat', 5200, 5600, 5400, CURRENT_DATE);