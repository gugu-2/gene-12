# Gene Vault - Bio Profile Dashboard

A modern, responsive genetic analysis dashboard built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 🧬 Interactive genetic traits visualization
- 📊 Real-time analytics and progress tracking
- 🎨 Modern UI with glassmorphism effects
- 📱 Fully responsive design
- 🔍 Advanced filtering and search capabilities
- 💡 Personalized recommendations
- 🎯 3D body mapping visualization
- 💬 AI-powered chat assistant

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd gene-vault-redesign
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
├── components/
│   └── GeneVaultProfile.tsx    # Main dashboard component
├── pages/
│   ├── _app.tsx               # App wrapper
│   └── index.tsx              # Home page
├── styles/
│   └── globals.css            # Global styles
├── public/                    # Static assets
└── package.json              # Dependencies
```

## Customization

- Modify `components/GeneVaultProfile.tsx` to update the dashboard
- Edit `styles/globals.css` for global styling changes
- Update `tailwind.config.js` for theme customization

## License

MIT License