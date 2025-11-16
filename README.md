# User Management CRUD App

A simple and elegant one-page web app to perform CRUD (Create, Read, Update, Delete) operations on user details. This project features a modern, responsive frontend built with **React, Vite, and Tailwind CSS**, and a backend powered by **Supabase**.

## ✨ Features

- **Create, Read, Update, Delete:** Full CRUD functionality for users.
- **Modern UI:** Clean, responsive, and intuitive user interface with modal forms.
- **Secure:** Uses environment variables to protect backend credentials, handled by Vite.
- **Optimized & Ready to Deploy:** Configured with Vite for a fast development experience and optimized builds, ready for easy deployment on Vercel.

## 🛠️ Tech Stack

- **Build Tool:** [Vite](https://vitejs.dev/)
- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** [Supabase](https://supabase.com/) (PostgreSQL Database, Authentication, and APIs)
- **Deployment:** [Vercel](https://vercel.com/)

## 🚀 Getting Started

Follow these instructions to get the project running on your local machine.

### 1. Supabase Setup

1.  **Create a Supabase Project:** Go to [supabase.com](https://supabase.com), create an account, and start a new project.
2.  **Create a `users` Table:**
    - In the Supabase dashboard, go to the **Table Editor**.
    - Create a new table named `users`.
    - Add two columns: `name` (type: `text`) and `age` (type: `int8`).
3.  **Set up Row Level Security (RLS) Policies:**
    - Go to **Authentication** > **Policies**.
    - Create policies to allow public `SELECT`, `INSERT`, `UPDATE`, and `DELETE` operations. For development, you can create a policy for each operation with the expression `true`.

### 2. Local Project Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
    cd YOUR_REPOSITORY_NAME
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create an environment file:**
    - Make a copy of the `.env.example` file and rename it to `.env`.
4.  **Add your Supabase credentials:**
    - In your Supabase project, go to **Project Settings** > **API**.
    - Find your **Project URL** and `anon` **public key**.
    - Paste these values into your `.env` file. **Note the `VITE_` prefix.**
    ```
    VITE_SUPABASE_URL="YOUR_SUPABASE_PROJECT_URL"
    VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
    ```
5.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open your browser to `http://localhost:5173` (or the URL shown in your terminal).

## Deploy to Vercel

1.  **Push to GitHub:** Create a GitHub repository and push your code.
2.  **Import Project in Vercel:**
    - Log in to your Vercel account.
    - Click **"Add New..."** -> **"Project"**.
    - Import your GitHub repository. Vercel will automatically detect that it's a Vite project.
3.  **Configure Environment Variables:**
    - In the project settings, go to the **"Environment Variables"** section.
    - Add the following two variables (**remember the `VITE_` prefix!**):
      - `VITE_SUPABASE_URL`: Your Supabase Project URL.
      - `VITE_SUPABASE_ANON_KEY`: Your Supabase `anon` public key.
4.  **Deploy:** Click the **"Deploy"** button. Vercel will build and deploy your site.