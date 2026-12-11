import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://njmbfaezsgsvxxhhmjxx.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_Kbamw8A_58gqpw_tziaF7Q_SGmfj2Ho'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
