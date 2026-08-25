'use client';

import { useState, useEffect } from 'react';
import { createClient, getAuthRedirectUrl } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';

interface MovieCardProps {
  movie: {
    id: number;
    title: string;
    poster_path?: string;
    release_date?: string;
    overview?: string;
  };
  userId?: string;
  initialWatched?: boolean;
}

export default function MovieCard({ movie, userId: initialUserId, initialWatched = false }: MovieCardProps) {
  const [watched, setWatched] = useState(initialWatched);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const supabase = createClient();

  // Fetch logged in user dynamic status & subscribe to auth changes
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };

    if (!initialUserId) {
      getUser();
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [initialUserId, supabase]);

  const activeUserId = initialUserId || user?.id;

  const toggleWatched = async () => {
    // If user is not signed in, show in-card authentication state
    if (!activeUserId) {
      setShowAuthModal(true);
      return;
    }

    setLoading(true);
    const newWatchedState = !watched;

    // Optimistic UI update
    setWatched(newWatchedState);

    const { error } = await supabase.from('watchlist').upsert(
      {
        user_id: activeUserId,
        media_id: movie.id,
        watched: newWatchedState,
      },
      { onConflict: 'user_id, media_id' }
    );

    if (error) {
      console.error('Error updating watchlist:', error.message);
      setWatched(!newWatchedState); // Revert
    }

    setLoading(false);
  };

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: getAuthRedirectUrl('/auth/callback'),
      },
    });
  };

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : '/placeholder-poster.png';

  return (
    <div className="relative group rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 flex flex-col justify-between">
      <div className="aspect-[2/3] w-full relative overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.title || 'Movie Poster'}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* User Auth Status Badge overlay */}
        {user && (
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[9px] text-zinc-300 border border-white/10">
            {user.email?.split('@')[0]}
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col gap-2">
        <h4 className="text-xs font-bold text-white line-clamp-1 truncate">
          {movie.title}
        </h4>

        <button
          onClick={toggleWatched}
          disabled={loading}
          className={`w-full py-1.5 px-2 rounded text-[10px] font-bold transition flex items-center justify-center gap-1 border ${
            watched
              ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50'
              : 'bg-zinc-800 text-slate-300 border-zinc-700 hover:text-white'
          }`}
        >
          {watched ? '✓ WATCHED' : '+ ADD TO WATCHED'}
        </button>

        {/* Auth prompt UI directly under the button when not signed in */}
        {showAuthModal && !activeUserId && (
          <div className="mt-2 rounded-xl border border-zinc-700 bg-zinc-950/90 p-3 shadow-lg shadow-black/20 backdrop-blur-md flex flex-col gap-2 text-[10px] text-zinc-300">
            <div className="flex flex-col gap-1 text-center">
              <span className="text-[9px] font-bold tracking-[0.3em] text-zinc-500 uppercase">
                Auth Required
              </span>
              <p className="font-semibold text-zinc-100">
                Please log in to save your progress.
              </p>
            </div>

            <div className="flex gap-2 mt-1">
              <button
                onClick={() => handleOAuthLogin('google')}
                className="flex-1 rounded-md bg-white px-2 py-1 font-bold text-black transition hover:bg-zinc-200"
              >
                Google
              </button>
              <button
                onClick={() => handleOAuthLogin('github')}
                className="flex-1 rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 font-bold text-white transition hover:bg-zinc-700"
              >
                GitHub
              </button>
            </div>
            <button 
              onClick={() => setShowAuthModal(false)}
              className="text-[9px] text-zinc-500 underline text-center transition hover:text-zinc-300"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}