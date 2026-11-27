# Suruthi Prathap S | MERN Stack Developer Portfolio

My personal portfolio website, built with React and Vite. It shows my projects, internships, skills and contact details.

**Live site:** https://suruthi-prathap.vercel.app/

## Projects

| Project | Stack | Links |
|---|---|---|
| **Telemedicine Healthcare Portal** (final year project) | React, Node.js, MongoDB, Python, WebRTC | [Live](https://telemedicine-webapp.netlify.app/) · [GitHub](https://github.com/SuruthiPrathap/Telemedicine) |
| **DineNow** (restaurant and cafe app) | React, React Router, Context API, Firebase | [Live](https://dinenow-ten.vercel.app/) · [GitHub](https://github.com/SuruthiPrathap/dinenow) |
| **ShopMate** (multi-vendor marketplace) | MongoDB, Express.js, React, Node.js, JWT, Cloudinary | [Live](https://shopmate-rc15.vercel.app/) · [GitHub](https://github.com/SuruthiPrathap/shopmate) |
| **Private Hub** (internal secure platform, internship project) | MERN, JWT, two-factor authentication | Private company project, so the code and demo are not public |

## Experience

- **MERN Stack Intern**, Tarcin Robotics, Madurai (Feb 2026 – July 2026)
- **Frontend Development Intern**, Hazzino Technologies, Theni (Jun 2025 – Jul 2025)

## Skills

- **Frontend:** React, JavaScript, HTML, CSS, React Router
- **Backend:** Node.js, Express.js, REST APIs, JWT authentication
- **Database:** MongoDB, Firebase
- **Tools:** Git, GitHub, Vercel, Netlify

## Portfolio features

- Sections: Hero, About, Skills, Projects, Experience, Currently Learning, Contact
- Responsive layout for desktop, tablet and mobile
- Large project previews with features, tech used, my contribution, and live and GitHub links
- Smooth scroll animations with GSAP, and reduced-motion support
- Download Resume button
- "Say hello" popup form that sends a message to my inbox
- All content kept in one file, `src/data/data.js`

## Tech stack

React, Vite, plain CSS (Flexbox, Grid, CSS variables), GSAP, Web3Forms, Netlify

## Run locally

Install Node.js (LTS), then run:

```bash
git clone https://github.com/SuruthiPrathap/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173`. To create a production build, run `npm run build`.

## Contact form setup

The "Say hello" popup uses [Web3Forms](https://web3forms.com). Create a file named `.env.local` in the project root and add your access key:

```
VITE_WEB3FORMS_KEY=your_access_key_here
```

Restart `npm run dev` after adding it. `.env.local` is not committed to Git. After deploying, add the same variable on the hosting site and add your live domain in the Web3Forms settings.

## Edit the content

Everything is in `src/data/data.js`: profile details, skills, projects, experience and learning. Project screenshots go in `public/projects/`, and the resume is `public/resume.pdf`.

## Project structure

```
src/
├── components/   Navbar, Hero, About, Skills, Projects, Project,
│                 Experience, Learning, Contact, ContactModal, Footer
├── data/         data.js (all content)
├── App.jsx
├── App.css
└── index.css
public/           projects/ (screenshots) and resume.pdf
```

## Deploy

1. Push the code to GitHub.
2. Import the repository on  Vercel.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Add the `VITE_WEB3FORMS_KEY` environment variable and deploy.

## Contact

- Email: [suruthiprathap814@gmail.com](mailto:suruthiprathap814@gmail.com)
- LinkedIn: [suruthi-prathap-3885742a2](https://www.linkedin.com/in/suruthi-prathap-3885742a2)
- GitHub: [SuruthiPrathap](https://github.com/SuruthiPrathap)
