
# 3D Developer Profile

A modern, interactive 3D developer portfolio website built with React, TypeScript, and Vite. Features stunning 3D animations, responsive design, and a sleek dark theme with purple/pink gradients.

![3D Developer Profile](https://img.shields.io/badge/React-18.3.1-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Vite](https://img.shields.io/badge/Vite-6.3.5-yellow) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-blue)

## 🌟 Features

- **3D Animations**: Interactive Three.js cube and Lottie animations
- **Responsive Design**: Fully responsive across all devices
- **Modern UI**: Dark theme with gradient effects and glassmorphism
- **Interactive Elements**: Hover effects, smooth scrolling, and modal dialogs
- **Profile Modal**: Detailed personal information display
- **Contact Form**: Integrated contact section
- **Projects Showcase**: Highlight key projects and achievements
- **Performance Optimized**: Fast loading with Vite bundler

## 🚀 Tech Stack

- **Frontend**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS with custom gradients
- **Animations**: Framer Motion and Lottie
- **3D Graphics**: Three.js and React Three Fiber
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Deployment**: Render (static site hosting)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/juwiijones984/juwii_developer_profile.git
cd juwii_developer_profile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🏗️ Build & Deployment

### Local Build
```bash
npm run build
```

### Deploy to Render

1. Push your code to GitHub
2. Connect your GitHub repository to Render
3. Use the following render.yaml configuration:

```yaml
services:
  - type: web
    name: juwii-developer-profile
    env: static
    buildCommand: npm run build
    staticPublishDir: build
```

4. Deploy and get your live URL

## 📁 Project Structure

```
juwii_developer_profile/
├── public/
│   └── profile-picture-BhYZs6sw.jpg
├── src/
│   ├── components/
│   │   ├── ui/          # Reusable UI components
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navigation.tsx
│   │   ├── ProfileModal.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ...          # Other components
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Profile Picture
Replace the image in `public/profile-picture-BhYZs6sw.jpg` with your own photo.

### Personal Information
Update personal details in:
- `src/components/ProfileModal.tsx`
- `src/components/HeroSection.tsx`
- `src/components/AboutSection.tsx`

### Colors and Theme
Modify gradients and colors in the component files or update Tailwind config.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**John Juwawa Sithole**
- Email: juwiijones984@gmail.com
- LinkedIn: [Your LinkedIn Profile]
- Portfolio: [Live Site URL]

## 🙏 Acknowledgments

- Original design from [Figma Community](https://www.figma.com/design/2hqLnHnkg3tD64HgAit713/3D-Developer-Profile)
- Icons by [Lucide](https://lucide.dev/)
- UI components by [Radix UI](https://www.radix-ui.com/)

---

⭐ If you like this project, give it a star on GitHub!