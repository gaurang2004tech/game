// supabase-init.js
// Replace the placeholders below with your Supabase project URL and anon/public key.
// IMPORTANT: Never commit your real anon key to a public repo. For local testing it's OK.

(function(){
  try {
    // the UMD build exposes a `supabase` object which contains `createClient`
    const { createClient } = supabase;

    // TODO: replace these with your project's values
    const SUPABASE_URL = "https://enzpqhmccftimhyxdqen.supabase.co";
    const SUPABASE_ANON_KEY = "sb_publishable_gPTj62LvqpXkSf4s7ZPL6w_v-dLDZAh";

    if (!SUPABASE_URL || SUPABASE_URL.includes('your-project-ref')) {
      console.warn('supabase-init.js: Please set SUPABASE_URL and SUPABASE_ANON_KEY in supabase-init.js');
    }

    const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // expose the client to the app
    window.supabaseClient = supabaseClient;
  } catch (err) {
    // If supabase script not loaded yet, warn the user
    console.warn('supabase-init.js: supabase library not found. Make sure the CDN script is loaded before this file.');
  }
})();
