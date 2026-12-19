// Planner 2027 — cloud sync settings.
// Paste the two values from Supabase → Project Settings → API (see README.md, step 2).
// The anon key is meant to be public: your data is protected by the Row Level
// Security rules in supabase/schema.sql, so only your signed-in account can read it.
// Leave both empty to use the planner offline on a single device.
window.PLANNER_CONFIG = {
  supabaseUrl: 'https://wettcspsapnoypbfwgbu.supabase.co',
  supabaseAnonKey: 'sb_publishable_09KZ2vPqhMMnSrjKDMdPMg_TRk9uQxd'
};
