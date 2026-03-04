# BookShelf

I built **BookShelf** because I needed a sanctuary for my books that didn't feel like a spreadsheet. Most book trackers are either too messy—I wanted something warm, minimal, and focused solely on the joy of reading. 

It’s built with **Next.js 16**, **Tailwind CSS 4**, and **MongoDB**, Frontend and backend is both powered by Next.js as to reduce deployment overhead and fast shipping of the application on vercel. I have used smooth animations to make logging your library feel as smooth for interactino

---

## What it does
- **Your Digital Library:** Log every book you've ever loved (or want to read).
- **Categorize with Ease:** Simple status badges (Reading, Completed, Want to Read) and custom tags to keep things organized.
- **Smart Insights:** A dashboard that tells you something useful about your reading habits.
- **Fast Search:** Find anything in your shelf instantly—no loading spinners required.
- **Secure & Private:** Your library is yours. Built with JWT and httpOnly cookies for peace of mind.

## The Tech stack used
I chose these tools because they get out of the way and let you build fast:
*   **Next.js 16 (App Router):** The foundation.
*   **Tailwind CSS 4:** For that ultra-clean, minimal aesthetic.
*   **Framer Motion:** Because every interaction should feel fluid and alive.
*   **MongoDB + Mongoose:** A flexible database for a flexible library.
*   **JWT & Bcrypt:** keeping the auth side solid and secure.

## Setting locally

If you want to run this on your own machine:

1.  **Clone it:**
    ```bash
    git clone https://github.com/vedchaudhari/personal-book-manager.git
    cd personal-book-manager
    ```

2.  **Dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env.local` file in the root and add:
    ```env
    MONGODB_URI=mongodb_connection_string
    JWT_SECRET=super_secret_key
    ```

4.  **Dev Mode:**
    ```bash
    npm run dev
    ```

Go to `localhost:3000` and start building your shelf!

## License
Feel free to use this as you like. It's under the MIT License.

---
Built by [Ved Chaudhari](https://vedchaudhari.vercel.app)
