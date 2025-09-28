# SaaSify - Modern SaaS Landing Page

A beautiful, modern SaaS landing page built with Next.js 15, ShadCN UI, and Framer Motion. Features a responsive design, dark mode support, and smooth animations.

## 🚀 Features

- **Modern Design**: Clean, professional layout with gradient backgrounds and floating elements
- **Responsive**: Fully responsive design that works on all devices
- **Dark Mode**: Built-in dark/light mode toggle with system preference detection
- **Animations**: Smooth entrance animations and hover effects using Framer Motion
- **Components**: Built with ShadCN UI components for consistency and accessibility
- **Mobile Navigation**: Mobile-friendly navigation with slide-out menu

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion (Motion)
- **Icons**: Lucide React
- **Theme**: next-themes for dark mode support

## 📦 Sections

- **Hero Section**: Eye-catching headline with animated CTA buttons
- **Features Section**: 4 feature cards with icons and descriptions
- **Pricing Section**: 3-tier pricing plans with popular badge
- **Testimonials**: Customer testimonials with star ratings
- **FAQ Section**: Expandable accordion with common questions
- **Footer**: Links and social media icons

## 🚀 Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Colors and Themes

The project uses CSS variables for theming. You can customize colors in `app/globals.css`:

```css
:root {
  --primary: oklch(0.205 0 0);
  --background: oklch(1 0 0);
  /* ... other color variables */
}
```

### Content

Update the content in `app/page.tsx` to match your brand:

- Company name and tagline
- Feature descriptions
- Pricing plans
- Testimonials
- FAQ content

### Animations

Modify animations in the Motion components:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

The theme toggle supports:

- Light mode
- Dark mode
- System preference (default)

## 🚀 Deployment

Deploy easily on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
