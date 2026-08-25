# MCU-CHRONO 🎬

A modern web application to track and explore the complete watching order of the Marvel Cinematic Universe (MCU), featuring authentication and watchlist management powered by Supabase.

## 🚀 Features

- **Chronological & Release Timelines**: Explore MCU movies and shows in accurate chronological order.
- **Watchlist & Progress Tracking**: Keep track of watched movies and personal progress.
- **User Authentication**: Secure login and profiles powered by Supabase Auth.
- **Fast & Responsive UI**: Built with Next.js 15+ (App Router) and optimized for all screen sizes.

---

## 🛠️ Environment Variables Setup

This project requires Supabase for backend authentication and database storage.

> **Important**: Do not commit your `.env.local` file containing your actual keys to version control.

1. Duplicate the example environment file:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and fill in your Supabase project credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

You can obtain these keys from your **[Supabase Dashboard](https://supabase.com/dashboard)** under **Project Settings > API**.

---

## 🌐 Deploying to Vercel & Supabase URL Configuration

When deploying the app to Vercel (or any production host), follow these essential steps to ensure authentication works seamlessly:

### 1. Add Environment Variables in Vercel
In your Vercel Project Settings > **Environment Variables**, add:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase Anon Key

### 2. Configure Supabase Redirect URLs
In your **[Supabase Dashboard](https://supabase.com/dashboard)**:
1. Go to **Authentication** > **URL Configuration**.
2. Set **Site URL** to your production domain (e.g. `https://mcu-chrono.vercel.app` or `http://localhost:3000` for local dev).
3. Under **Redirect URLs**, add:
   - `http://localhost:3000/**` (for local development)
   - `https://<your-vercel-domain>.vercel.app/**` (e.g. `https://mcu-chrono.vercel.app/**`)
   - `https://<your-vercel-domain>.vercel.app/auth/callback`
   - `https://*.vercel.app/**` (optional, for Vercel preview deployments)

> **Note**: If your Vercel URL is not added to Supabase Redirect URLs, Supabase will fall back to redirecting to `localhost:3000`, causing a `localhost refused to connect` error.

---

## 💻 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building for Production

To test the build locally before deploying:

```bash
npm run build
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
