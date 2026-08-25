'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient, getAuthRedirectUrl } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { ArrowLeft, Film, Mail, User, LogOut, Shield } from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [displayNameInput, setDisplayNameInput] = useState('');
  const [favoriteCharacter, setFavoriteCharacter] = useState('');

  const supabase = createClient();

  const displayName =
    displayNameInput.trim() ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'Marvel Fan';

  const avatarUrl = user?.user_metadata?.avatar_url || user?.user_metadata?.picture;
  const userEmail = user?.email || 'No email available';
  const favoriteCharacterDisplay =
    favoriteCharacter.trim() || user?.user_metadata?.favorite_mcu_character || 'Not set yet';

  useEffect(() => {
    const init = async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      setUser(currentUser);
      setDisplayNameInput(
        currentUser?.user_metadata?.full_name ||
        currentUser?.user_metadata?.name ||
        window.localStorage.getItem('mcu-profile-name') ||
        ''
      );
      setFavoriteCharacter(currentUser?.user_metadata?.favorite_mcu_character || '');
      setLoading(false);
    };

    init();
  }, [supabase]);

  useEffect(() => {
    document.body.dataset.theme = 'dark';
  }, []);

  const handleSignInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: getAuthRedirectUrl('/auth/callback'),
      },
    });
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const saveProfileSettings = async () => {
    if (!user) return;

    setSaving(true);

    const nextDisplayName = displayNameInput.trim();
    const nextFavoriteCharacter = favoriteCharacter.trim();

    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: nextDisplayName,
          name: nextDisplayName,
          favorite_mcu_character: nextFavoriteCharacter,
        },
      });

      if (error) {
        throw error;
      }

      const refreshedUser = data.user ?? (await supabase.auth.getUser()).data.user;
      if (refreshedUser) {
        setUser(refreshedUser);
        setDisplayNameInput(
          refreshedUser.user_metadata?.full_name ||
            refreshedUser.user_metadata?.name ||
            nextDisplayName ||
            ''
        );
        setFavoriteCharacter(refreshedUser.user_metadata?.favorite_mcu_character || nextFavoriteCharacter || '');
      }

      window.localStorage.setItem('mcu-profile-name', nextDisplayName);
    } catch (error) {
      console.error('Error saving profile settings:', error);
      window.localStorage.setItem('mcu-profile-name', nextDisplayName);
      setDisplayNameInput(nextDisplayName);
      setFavoriteCharacter(nextFavoriteCharacter);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#090a0f] px-6 py-10 text-slate-100">
        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-[#11131d] p-8 text-center text-slate-400 shadow-2xl shadow-black/30">
          Loading profile...
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#090a0f] px-6 py-10 text-slate-100">
        <div className="mx-auto max-w-2xl rounded-3xl border border-zinc-800 bg-[#11131d] p-8 shadow-2xl shadow-black/30">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-red-500">Profile</p>
          <h1 className="mt-2 text-3xl font-black text-white">Sign in to view your profile</h1>
          <p className="mt-3 text-slate-400">
            Your name, email, favorite MCU character, and theme settings live here once you are signed in.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleSignInWithGoogle}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
            >
              Sign in with Google
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090a0f] px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-4 py-2 text-sm font-semibold text-white transition hover:border-zinc-700 hover:bg-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          <button
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/15"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>

        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#11131d] shadow-2xl shadow-black/30">
          <div className="border-b border-zinc-800 bg-[#0d0e17] px-6 py-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-red-500">Account</p>
            <h1 className="mt-2 text-3xl font-black text-white">Profile and Settings</h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage your name, email, and favorite MCU character in one place.
            </p>
          </div>

          <div className="grid gap-5 p-6 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="space-y-5">
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0e17] p-5">
                <div className="flex items-center gap-4">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="h-16 w-16 rounded-2xl object-cover" />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-2xl font-black text-white">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h2 className="truncate text-xl font-bold text-white">{displayName}</h2>
                    <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Mail className="h-3.5 w-3.5" />
                      <span className="truncate">{userEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-800 bg-[#0d0e17] p-5">
                  <Film className="h-5 w-5 text-emerald-400" />
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">Watched</p>
                  <p className="mt-1 text-2xl font-black text-white">Saved in your account</p>
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-[#0d0e17] p-5">
                  <Shield className="h-5 w-5 text-sky-400" />
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">Sync</p>
                  <p className="mt-1 text-2xl font-black text-white">Account backed up</p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0e17] p-5">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-red-400" />
                  <div>
                    <p className="font-semibold text-slate-100">Profile Details</p>
                    <p className="text-xs text-slate-500">Name, email, and your favorite MCU character.</p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-zinc-800 bg-[#11131d] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">Name</p>
                    <input
                      value={displayNameInput}
                      onChange={(event) => setDisplayNameInput(event.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-zinc-700 bg-[#090a0f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-[#11131d] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">Email</p>
                    <p className="mt-1 text-sm font-semibold text-white truncate">{userEmail}</p>
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-[#11131d] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">Favorite MCU Character</p>
                    <p className="mt-1 text-sm font-semibold text-white">{favoriteCharacterDisplay}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-[#0d0e17] p-5">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="font-semibold text-slate-100">Settings</p>
                    <p className="text-xs text-slate-500">Update your favorite MCU character.</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">Favorite MCU Character</p>
                  <input
                    value={favoriteCharacter}
                    onChange={(event) => setFavoriteCharacter(event.target.value)}
                    placeholder="For example: Iron Man"
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-[#11131d] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-500/50"
                  />
                  <button
                    type="button"
                    onClick={saveProfileSettings}
                    disabled={saving}
                    className="mt-3 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-900/40 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? 'Saving...' : 'Save Profile'}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
