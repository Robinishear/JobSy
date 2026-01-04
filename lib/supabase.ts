import { createClient } from '@supabase/supabase-js';

// এই কোডটি আপনার প্রোজেক্টের সাথে Supabase-কে যুক্ত করে
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);