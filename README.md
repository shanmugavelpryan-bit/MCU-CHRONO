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

To build the application for deployment:

```bash
npm run build
```

When deploying to platforms like **Vercel**, ensure you add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to your project's Environment Variables settings.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
