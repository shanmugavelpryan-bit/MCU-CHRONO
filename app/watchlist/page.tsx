'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient, getAuthRedirectUrl } from '@/lib/supabase/client';
import MovieCard from '@/components/MovieCard';
import { User } from '@supabase/supabase-js';
import { Film, LogIn, ChevronRight } from 'lucide-react';

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    const loadSession = async () => {
      // getUser() guarantees session validation directly via server cookies
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        await fetchWatchlist(user.id);
      } else {
        setLoading(false);
      }
    };

    loadSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        fetchWatchlist(currentUser.id);
      } else {
        setWatchlist([]);
        setLoading(false);
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, [supabase]);

  const fetchWatchlist = async (userId: string) => {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId)
      .eq('watched', true);

    if (!error && data) {
      const formattedMovies = data.map((item) => ({
        id: item.media_id,
        title: item.title,
        poster_path: item.poster_path,
      }));
      setWatchlist(formattedMovies);
    }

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

  if (loading) {
    return <div className="min-h-screen bg-slate-950 text-white p-8">Loading your list...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#090a0f] text-slate-100 px-6 py-10">
        <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center">
          <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#11131d] shadow-2xl shadow-black/40">
            <div className="border-b border-slate-800 bg-[#0d0e17] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-lg font-black text-white">
                  <Film className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-red-500">
                    Access Required
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-white">
                    Sign in to view your watched list.
                  </h2>
                </div>
              </div>
            </div>

            <div className="space-y-4 px-5 py-5">
              <p className="text-sm leading-6 text-slate-400">
                Your watched movies are saved to your account, so sign in to see them here and keep them synced.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleSignInWithGoogle}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
                >
                  <LogIn className="h-4 w-4" />
                  Sign in with Google
                </button>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#151726] px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-[#1a1d29] hover:text-white"
                >
                  Back to Home
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <header className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-400">MCUCHRONO</h1>
        <Link href="/" className="text-slate-400 hover:text-white">← Back to Home</Link>
      </header>

      <section className="max-w-6xl mx-auto">
        {watchlist.length === 0 ? (
          <p className="text-slate-400">You haven't marked any movies as watched yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {watchlist.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                userId={user.id}
                initialWatched={true}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}