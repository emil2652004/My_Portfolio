# Emil Baiju - Portfolio Website

A modern, responsive portfolio website showcasing my work as a Full-Stack Developer. Built with React, Vite, and Tailwind CSS, featuring a stunning video background and smooth animations.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-6.0.1-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-cyan)

## 🌟 Features

- **Dynamic Video Background** - Immersive UHD video background with overlay effects
- **Responsive Design** - Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Animations** - Custom fade-in, float, and scale animations
- **Glassmorphism UI** - Modern glass-effect design with backdrop blur
- **Contact Form** - Functional contact form with Node.js/Express backend and OAuth2 email
- **Project Showcase** - Interactive project cards with live demos and GitHub links
- **Skills Display** - Filterable skill tags with smooth transitions
- **Social Integration** - Links to GitHub, LinkedIn, and Instagram
- **Dark Theme** - Elegant dark blue and cyan color scheme

## 🚀 Tech Stack

### Frontend

- **React 18.3.1** - JavaScript library for building user interfaces
- **Vite 6.0.1** - Next-generation frontend build tool
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Framer Motion** - Animation library for React

### Backend

- **Node.js** - JavaScript runtime environment
- **Express** - Web application framework
- **Nodemailer** - Email sending module with OAuth2
- **MongoDB Atlas** - Cloud database for storing contact submissions
- **CORS** - Cross-origin resource sharing middleware

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Clone Repository

```bash
git clone https://github.com/emil2652004/My_Portfolio.git
cd My_Portfolio
```

### Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=3001
MONGODB_URI=your_mongodb_connection_string
EMAIL_USER=your_email@gmail.com
EMAIL_CLIENT_ID=your_google_oauth_client_id
EMAIL_CLIENT_SECRET=your_google_oauth_client_secret
EMAIL_REFRESH_TOKEN=your_google_oauth_refresh_token
```

## 🏃‍♂️ Running the Project

### Development Mode

**Frontend:**

```bash
npm run dev
```

Runs on `http://localhost:5173`

**Backend:**

```bash
cd server
node server.js
```

Runs on `http://localhost:3001`

### Build for Production

```bash
npm run build
npm run preview
```

## 📂 Project Structure

```
My_Portfolio/
├── public/
│   ├── og-image.png            # 1200x630 social preview
│   └── resume.pdf              # Downloadable CV
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   └── Footer.jsx          # Footer component
│   ├── pages/
│   │   └── Home.jsx            # Main portfolio page
│   ├── data/
│   │   ├── projects.js         # Project data
│   │   └── skills.js           # Skills data
│   ├── App.tsx                 # Root component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── server/
│   ├── server.js              # Express backend
│   └── .env                   # Environment variables
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 Color Palette

- **Primary**: Cyan (#00FFFF)
- **Secondary**: Blue (#0000FF)
- **Accent**: Dark Blue (#1E3A5F)
- **Background**: Black with video overlay
- **Text**: White (#FFFFFF)

## ✨ Key Components

### Home Page

- **Hero Section** - Introduction with animated text and CTA buttons
- **About Section** - Professional background and achievements
- **Skills Section** - Categorized tech stack with filters
- **Projects Section** - Portfolio projects with descriptions
- **Contact Section** - Contact form and information

### Backend API

- `POST /api/contact` - Send contact form emails
- OAuth2 authentication for secure email sending
- MongoDB integration for message storage

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🌐 Deployment

### Frontend (Vercel/Netlify)

```bash
npm run build
# Deploy the 'dist' folder
```

### Backend (Render/Railway)

```bash
cd server
node server.js
```

## 🔗 Links

- **Live Demo**: [Coming Soon]
- **GitHub**: [@emil2652004](https://github.com/emil2652004)
- **LinkedIn**: [Emil Baiju](https://www.linkedin.com/in/emil-baiju-265eb)
- **Email**: emilbaiju2652004@gmail.com

## 👨‍💻 About Me

I'm Emil Baiju, an IT Graduate and Full-Stack Developer passionate about creating exceptional digital experiences. I specialize in:

- **Full-Stack Development** - MERN stack expertise
- **Mobile Development** - Flutter applications
- **AI/ML** - Python-based machine learning
- **Backend Development** - Node.js and Express

### Achievements

- 🏆 NASA Space Apps Challenge 2025 Winner
- 💼 Full-Stack Developer at Leopard Tech Labs

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Video background from [Pexels](https://www.pexels.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

Made with ❤️ by Emil Baiju | © 2025 All rights reserved

## 🚀 Deployment

**Frontend (Vercel):** import the repo (framework preset: Vite — `vercel.json` sets build/output/headers).
Set `VITE_API_URL` to the backend URL (no trailing slash). Optional: `VITE_SITE_URL=https://your-domain.com` for canonical/OG URLs,
`robots.txt` and `sitemap.xml`.

**Contact backend (Render):** `render.yaml` defines the web service (`npm start` runs `server/server.js`). Set `emailid`,
`ClientID`, `client_secret`, `refresh_token` (Gmail OAuth, see `.env.example`) and `ALLOWED_ORIGINS` (your site URL).
Mail is sent through the Gmail HTTP API because SMTP is blocked on Render's free tier.
