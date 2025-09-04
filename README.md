# My Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Material-UI. This portfolio showcases my projects, skills, and experience in a clean and interactive way.

## Features

- 🚀 Responsive design that works on all devices
- 🎨 Modern UI with smooth animations and transitions
- 📱 Mobile-first approach
- 🎯 Optimized for performance and accessibility
- 🌓 Dark theme by default

## Technologies Used

- ⚛️ React 18
- 📘 TypeScript
- 🎨 Material-UI (MUI) v5
- 🎭 Framer Motion for animations
- 📱 React Router for navigation
- 📝 React Scroll for smooth scrolling
- 🎨 Emotion for styling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v7 or higher) or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/my-portfolio.git
   cd my-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production to the `build` folder
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (use with caution)
- `npm run deploy` - Deploys the app to GitHub Pages

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── About/         # About section
│   ├── Contact/       # Contact section
│   ├── Footer/        # Footer component
│   ├── Header/        # Navigation header
│   ├── Hero/          # Hero section
│   └── Projects/      # Projects showcase
├── theme/            # Theme configuration
└── App.tsx           # Main App component
```

## Customization

1. **Update Personal Information**:
   - Update your name, email, and social media links in the respective components.
   - Update the `projects` array in `Projects.tsx` with your own projects.
   - Update the `skills` array in `About.tsx` with your skills.

2. **Styling**:
   - The color scheme can be modified in the `theme.ts` file.
   - Global styles can be found in `App.css` and `index.css`.

## Deployment

### GitHub Pages

1. Update the `homepage` field in `package.json` to your GitHub Pages URL:
   ```json
   "homepage": "https://yourusername.github.io/my-portfolio"
   ```

2. Install `gh-pages` if you haven't already:
   ```bash
   npm install --save gh-pages
   ```

3. Deploy to GitHub Pages:
   ```bash
   npm run deploy
   ```

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Fmy-portfolio)

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/my-portfolio)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Design inspired by [Brittany Chiang's portfolio](https://brittanychiang.com/)
- Built with [Create React App](https://create-react-app.dev/)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Fonts from [Google Fonts](https://fonts.google.com/)
