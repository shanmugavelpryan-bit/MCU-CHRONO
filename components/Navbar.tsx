'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient, getAuthRedirectUrl } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { MCU_MEDIA_TOTAL } from '@/lib/mcuCounts';
import { User, LogOut } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [watchedCount, setWatchedCount] = useState(0);
  
  const supabase = createClient();

  useEffect(() => {
    // 1. Fetch initial user session
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        await fetchWatchedCount(user.id);
      } else {
        setWatchedCount(0);
        setLoading(false);
      }
      setLoading(false);
    };

    checkUser();

    const handleProgressUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{
        watchedCount: number;
        unwatchedCount: number;
      }>;

      setWatchedCount(customEvent.detail.watchedCount);
      setLoading(false);
    };

    window.addEventListener('mcu-progress-updated', handleProgressUpdate);

    // 2. Subscribe to auth changes (Sign-in, Sign-out, OAuth redirect)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        fetchWatchedCount(currentUser.id);
      } else {
        setWatchedCount(0);
        setLoading(false);
      }
    });

    return () => {
      subscription.unsubscribe();
      window.removeEventListener('mcu-progress-updated', handleProgressUpdate);
    };
  }, [supabase]);

  useEffect(() => {
    document.body.dataset.theme = 'dark';
    window.localStorage.removeItem('mcu-theme');
  }, []);

  const fetchWatchedCount = async (userId: string) => {
    const { data } = await supabase
      .from('watchlist')
      .select('watched')
      .eq('user_id', userId)
      .eq('watched', true);

    setWatchedCount(data?.length ?? 0);
    setLoading(false);
  };

  const handleSignInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: getAuthRedirectUrl('/auth/callback'),
      },
    });
  };

  const handleSignOut = async () => {
    setDropdownOpen(false);
    await supabase.auth.signOut();
  };

  // Helper avatar fallback based on user details
  const avatarUrl = user?.user_metadata?.avatar_url;
  const userInitials = user?.email ? user.email.slice(0, 2).toUpperCase() : 'U';
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0];
  const unwatchedCount = Math.max(0, MCU_MEDIA_TOTAL - watchedCount);



  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-4 py-2 transition hover:border-zinc-700 hover:bg-zinc-900">
          <span className="text-lg font-bold tracking-wider text-white">
            MCU<span className="text-red-500">CHRONO</span>
          </span>
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-950/40 px-3 py-2 text-xs">
              <span className="text-[9px] tracking-widest font-bold text-zinc-500">WATCHED</span>
              <span className="font-black text-emerald-400">{watchedCount}</span>
            </div>

            <div className="hidden md:flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-950/40 px-3 py-2 text-xs">
              <span className="text-[9px] tracking-widest font-bold text-zinc-500">UNWATCHED</span>
              <span className="font-black text-amber-400">{unwatchedCount}</span>
            </div>

            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/70 transition hover:border-zinc-700 hover:bg-zinc-900"
              aria-label="Open account menu"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="h-11 w-11 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {userInitials}
                </div>
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute right-4 top-14 w-72 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40">
                <div className="border-b border-zinc-800 px-4 py-4">
                  <div className="flex items-center gap-3">
                    {avatarUrl ? (
                      <img
                        src={avatarUrl}
                        alt={displayName}
                        className="h-11 w-11 rounded-2xl object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-bold text-white">
                        {userInitials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">{displayName}</p>
                      <p className="truncate text-[10px] text-zinc-500">{user.email}</p>
                    </div>
                  </div>
                </div>

                <div className="border-b border-zinc-800 px-4 py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500">Watched</span>
                    <span className="font-bold text-emerald-400">{watchedCount}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">Unwatched</span>
                    <span className="font-bold text-amber-400">{unwatchedCount}</span>
                  </div>
                </div>

                <div className="px-2 py-2">
                  <Link
                    href="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                  >
                    <User className="h-4 w-4 text-zinc-400" />
                    Profile & Settings
                  </Link>
                </div>

                <button
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2 border-t border-zinc-800 px-4 py-3 text-left text-sm text-rose-400 transition hover:bg-zinc-800"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={handleSignInWithGoogle}
            className="flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-4 py-2 text-sm font-semibold text-white transition hover:border-zinc-700 hover:bg-zinc-900"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}