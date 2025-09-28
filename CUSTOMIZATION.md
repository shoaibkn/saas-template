# 🎨 Customization Guide

This guide explains how to customize all aspects of your SaaS landing page using the `lib/constants.ts` file.

## 📁 File Structure

All customizable content is centralized in `lib/constants.ts`. This makes it easy to update your landing page without touching the component code.

## 🚀 Quick Start

1. Open `lib/constants.ts`
2. Find the section you want to customize
3. Update the values
4. Save the file
5. Your changes will appear immediately in the browser

## 📝 Available Sections

### 1. Site Configuration (`SITE_CONFIG`)

```typescript
export const SITE_CONFIG = {
  name: "SaaSify", // Your company name
  tagline: "Scale Your Business With Smart Tools",
  description: "The all-in-one platform...", // Meta description
  url: "https://saasify.com", // Your website URL
  ogImage: "/og-image.jpg", // Open Graph image
  links: {
    twitter: "https://twitter.com/saasify",
    github: "https://github.com/saasify",
    linkedin: "https://linkedin.com/company/saasify",
  },
};
```

### 2. Navigation (`NAVIGATION`)

```typescript
export const NAVIGATION = {
  logo: "SaaSify", // Logo text
  links: [
    // Navigation menu items
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ],
  cta: {
    signIn: "Sign In", // Sign in button text
    getStarted: "Get Started", // CTA button text
  },
};
```

### 3. Hero Section (`HERO`)

```typescript
export const HERO = {
  badge: {
    text: "🚀 New: AI-Powered Analytics", // Badge text
    variant: "secondary" as const, // Badge style
  },
  headline: {
    main: "Scale Your Business", // Main headline
    sub: "With Smart Tools", // Sub headline
  },
  description: "The all-in-one platform...", // Hero description
  buttons: {
    primary: {
      text: "Start Free Trial", // Primary button text
      icon: "ArrowRight" as const, // Button icon
    },
    secondary: {
      text: "Watch Demo", // Secondary button text
      variant: "outline" as const, // Button style
    },
  },
};
```

### 4. Features Section (`FEATURES`)

```typescript
export const FEATURES = {
  title: "Powerful Features", // Section title
  description: "Everything you need...", // Section description
  items: [
    {
      icon: "Zap" as const, // Icon name (from Lucide)
      title: "Lightning Fast", // Feature title
      description: "Optimized performance...", // Feature description
    },
    // Add more features...
  ],
};
```

**Available Icons:** `Zap`, `Shield`, `Users`, `BarChart3`, `Github`, `Twitter`, `Linkedin`, `Mail`, `Phone`, `Check`, `Star`, `ArrowRight`

### 5. Pricing Section (`PRICING`)

```typescript
export const PRICING = {
  title: "Simple Pricing", // Section title
  description: "Choose the plan...", // Section description
  plans: [
    {
      name: "Starter", // Plan name
      price: "$29", // Price
      period: "/month", // Billing period
      description: "Perfect for small teams...", // Plan description
      features: [
        // Feature list
        "Up to 5 team members",
        "10GB storage",
        // Add more features...
      ],
      popular: false, // Is this the popular plan?
      cta: "Get Started", // Button text
    },
    // Add more plans...
  ],
  popularBadge: "Most Popular", // Popular plan badge text
};
```

### 6. Testimonials Section (`TESTIMONIALS`)

```typescript
export const TESTIMONIALS = {
  title: "What Our Customers Say", // Section title
  description: "Join thousands...", // Section description
  items: [
    {
      name: "Sarah Johnson", // Customer name
      role: "CEO, TechStart", // Customer role/company
      content: "SaaSify has transformed...", // Testimonial text
      rating: 5, // Star rating (1-5)
    },
    // Add more testimonials...
  ],
};
```

### 7. FAQ Section (`FAQ`)

```typescript
export const FAQ = {
  title: "Frequently Asked Questions", // Section title
  description: "Everything you need...", // Section description
  items: [
    {
      question: "How does the free trial work?", // FAQ question
      answer: "Our free trial gives you...", // FAQ answer
    },
    // Add more FAQs...
  ],
};
```

### 8. Footer Section (`FOOTER`)

```typescript
export const FOOTER = {
  company: {
    name: "SaaSify", // Company name
    description: "The all-in-one platform...", // Company description
  },
  links: {
    product: ["Features", "Pricing", "Integrations", "API"], // Product links
    company: ["About", "Blog", "Careers", "Contact"], // Company links
    support: ["Help Center", "Documentation", "Status", "Community"], // Support links
  },
  social: [
    // Social media links
    { name: "Github", icon: "Github" as const, href: "#" },
    { name: "Twitter", icon: "Twitter" as const, href: "#" },
    { name: "LinkedIn", icon: "Linkedin" as const, href: "#" },
  ],
  copyright: "© 2024 SaaSify. All rights reserved.", // Copyright text
};
```

## 🎨 Visual Customization

### Gradients (`VISUAL.gradients`)

```typescript
export const VISUAL = {
  gradients: {
    hero: "bg-gradient-to-r from-primary to-primary/60", // Hero text gradient
    background:
      "bg-gradient-to-br from-primary/5 via-transparent to-primary/10", // Background gradient
  },
  // Floating elements for visual interest
  floatingElements: [
    {
      position: "top-20 left-10", // Position
      size: "w-20 h-20", // Size
      color: "bg-primary/10", // Color
      animation: "animate-pulse", // Animation
    },
    // Add more floating elements...
  ],
};
```

### Animations (`ANIMATIONS`)

```typescript
export const ANIMATIONS = {
  nav: {
    initial: { y: -100, opacity: 0 }, // Initial state
    animate: { y: 0, opacity: 1 }, // Animate to state
    transition: { duration: 0.6 }, // Transition settings
  },
  // More animation configurations...
};
```

## 🔧 Advanced Customization

### Adding New Sections

1. Add your section configuration to `constants.ts`
2. Import it in `app/page.tsx`
3. Use it in your JSX

### Custom Icons

1. Import the icon from `lucide-react`
2. Add it to the `iconMap` in `app/page.tsx`
3. Reference it in your constants

### Custom Colors

Update the color variables in `app/globals.css`:

```css
:root {
  --primary: oklch(0.205 0 0); // Primary color
  --background: oklch(1 0 0); // Background color
  /* ... other colors */
}
```

## 📱 Responsive Design

The landing page is fully responsive. All sections automatically adapt to different screen sizes:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

Dark mode is automatically handled by the theme system. Colors will switch based on the user's preference or manual toggle.

## 🚀 Deployment

After customizing your content:

1. Test your changes locally: `npm run dev`
2. Build for production: `npm run build`
3. Deploy to your hosting platform

## 💡 Tips

- **Keep descriptions concise** for better readability
- **Use consistent tone** across all sections
- **Test on mobile devices** to ensure good UX
- **Update social links** with your actual URLs
- **Add your real testimonials** for credibility

## 🆘 Need Help?

If you need help customizing your landing page:

1. Check the existing examples in `constants.ts`
2. Refer to the ShadCN UI documentation for component props
3. Look at the Tailwind CSS documentation for styling options

Happy customizing! 🎉
