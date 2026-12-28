import type { User } from '@supabase/supabase-js'

// Local testing without Supabase: with VITE_DEV_AUTH=true under `vite dev`,
// the app acts as one signed-in user (the backend needs DEV_AUTH_USER_ID set
// too). `import.meta.env.DEV` is false in production builds, so this is too.
export const DEV_AUTH =
  import.meta.env.DEV && import.meta.env.VITE_DEV_AUTH === 'true'

// Only the fields the app reads.
export const DEV_USER = {
  id: '00000000-0000-0000-0000-000000000001',
  email: 'dev@localhost',
} as User
