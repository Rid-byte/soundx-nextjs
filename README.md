# SoundX

A full-stack web application built with Next.js, React, and MongoDB/MySQL, featuring user authentication, an admin analytics dashboard, and dynamic content pages.

**Live project:** [http://43.204.239.227:3002/](http://43.204.239.227:3002/)

## 🚀 Features

### User Features

* User registration and login with JWT-based authentication
* Secure password storage with bcrypt hashing
* SMS notifications / OTP verification via Twilio
* Markdown-driven content pages (blog/articles)
* Responsive, animated UI with smooth page transitions
* Image/carousel sliders for showcasing content
* Downloadable/exportable page snapshots (via HTML-to-canvas export)

### Admin Panel

* Dashboard with analytics and data visualizations
* Content management (create, edit, organize pages/posts)
* User management
* Activity and performance tracking via interactive charts

## 🛠️ Tech Stack

* **Framework:** Next.js 16 (App Router)
* **Frontend:** React 19, TypeScript, Tailwind CSS 4
* **Animation:** Framer Motion
* **UI Components:** Lucide React (icons), Swiper (carousels)
* **Charts/Analytics:** Chart.js
* **Backend/Database:** MongoDB, MySQL (via `mysql2`)
* **Authentication:** JWT (`jsonwebtoken`) + bcrypt (`bcryptjs`)
* **Content Processing:** `react-markdown`, `remark-gfm`, `gray-matter`
* **Web Scraping/Parsing:** Cheerio, Turndown (HTML-to-Markdown)
* **Notifications:** Twilio (SMS)
* **Tools:** npm, Git, ESLint

## 💻 Technical Implementation

**Architecture:** Next.js App Router with server-side rendering and API routes

**Key Components Built:**

* API routes for authentication, content, and data management
* JWT-based session/auth middleware for protected routes
* MongoDB and MySQL data layers for persistence
* Reusable, animated React components styled with Tailwind CSS
* Markdown content pipeline (frontmatter parsing + rendering)
* Chart.js-powered admin dashboard for analytics
* Twilio integration for SMS notifications

**Code Quality:**

* Written in TypeScript for type safety
* ESLint enforced code standards
* Secure authentication practices (hashed passwords, signed JWTs)
* Clean, modular project structure separating UI, API, and data logic

---

Full source code available for review upon request.
