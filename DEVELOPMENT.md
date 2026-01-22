# Development Setup Guide

Complete guide for setting up and developing the React Portfolio project.

## Prerequisites

### Required
- **Node.js**: 16.0.0 or higher
- **npm**: 8.0.0 or higher (comes with Node.js)
- **Git**: For version control
- **Code Editor**: VS Code (recommended) or your preferred editor

### Optional
- **Yarn** or **pnpm**: Alternative package managers
- **Git GUI**: GitHub Desktop or GitKraken
- **Browser DevTools**: Chrome, Firefox DevTools

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/react-portfolio.git
cd react-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

This will install all packages listed in `package.json`.

### 3. Verify Installation
```bash
npm --version
node --version
```

## Project Structure

```
react-portfolio/
├── src/
│   ├── components/           # Reusable React components
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── index.ts          # Component exports
│   ├── context/              # React Context
│   │   └── ThemeContext.tsx   # Dark/Light mode
│   ├── hooks/                # Custom React hooks
│   │   └── useReducedMotion.ts
│   ├── styles/               # Global styles
│   │   └── globals.css       # Tailwind + custom styles
│   ├── App.tsx               # Root component
│   └── main.tsx              # Application entry point
├── public/                   # Static assets
├── index.html                # HTML template
├── package.json              # Dependencies & scripts
├── tsconfig.json             # TypeScript config
├── vite.config.ts            # Vite config
├── tailwind.config.js        # Tailwind CSS config
├── postcss.config.js         # PostCSS config
├── README.md                 # Project overview
├── ACCESSIBILITY_REPORT.md   # WCAG compliance details
└── DEPLOYMENT.md             # Deployment guide
```

## Development Workflow

### 1. Start Development Server
```bash
npm run dev
```

The application will:
- Start on `http://localhost:3000`
- Auto-open in your default browser
- Hot-reload on file changes
- Show errors in terminal and browser

### 2. Make Changes
Edit files in the `src/` directory. The dev server will automatically reload.

### 3. Test Your Changes
- Test in browser
- Test with keyboard navigation (Tab, Enter, etc.)
- Test with mobile viewport (DevTools device emulation)
- Test with screen reader (NVDA, JAWS, VoiceOver)

### 4. Build for Production
When ready to deploy:
```bash
npm run build
```

This will:
- Compile TypeScript
- Optimize assets
- Generate production build in `dist/` folder
- Show file sizes and performance metrics

### 5. Preview Production Build
```bash
npm run preview
```

This serves the built version locally at `http://localhost:4173`

## Common Development Tasks

### Adding a New Component

1. **Create the component file**
```tsx
// src/components/MyComponent.tsx
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const MyComponent = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="my-section" aria-labelledby="my-section-title">
      <h2 id="my-section-title">My Section</h2>
      {/* Component content */}
    </section>
  );
};
```

2. **Export from index.ts**
```typescript
// src/components/index.ts
export { MyComponent } from './MyComponent';
```

3. **Use in App.tsx**
```tsx
import { MyComponent } from './components';

function App() {
  return (
    <main>
      <MyComponent />
    </main>
  );
}
```

### Adding Styles

Use Tailwind CSS classes:
```tsx
<div className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg">
  Styled with Tailwind
</div>
```

Or add custom CSS to `globals.css`:
```css
@layer components {
  .custom-class {
    @apply px-4 py-2 rounded-lg;
  }
}
```

### Updating Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        600: '#0284c7',
        // ...
      },
    },
  },
}
```

### Adding Animations

Use Framer Motion:
```tsx
import { motion } from 'framer-motion';

export const MyComponent = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      Content
    </motion.div>
  );
};
```

## Code Quality

### Run Linting
```bash
npm run lint
```

This checks for:
- TypeScript errors
- ESLint rules
- Best practices
- Accessibility issues (with proper config)

### Fix Linting Errors
Some errors can be fixed automatically:
```bash
npm run lint -- --fix
```

## Debugging

### In Browser DevTools

1. **Chrome/Edge**
   - Open DevTools: `F12` or `Ctrl+Shift+I`
   - Go to Sources tab
   - Set breakpoints in code
   - Step through code execution

2. **React DevTools**
   - Install React DevTools extension
   - Inspect component hierarchy
   - View props and state
   - Profile performance

3. **Console**
   - View errors and warnings
   - Use `console.log()` for debugging
   - Test expressions in console

### TypeScript Errors

TypeScript will:
- Show errors in terminal
- Show errors in editor (if using VS Code)
- Prevent build if there are type errors
- Help catch bugs before runtime

Fix by:
- Adding proper types
- Using `type` or `interface`
- Using `as const` for literals
- Importing types from libraries

## Testing Accessibility

### Keyboard Navigation
1. Press `Tab` to move forward through elements
2. Press `Shift+Tab` to move backward
3. Press `Enter` to activate buttons
4. Press `Escape` to close menus
5. Verify focus is always visible

### Screen Reader (NVDA - Windows)
1. Download NVDA from [nvaccess.org](https://www.nvaccess.org/)
2. Start NVDA
3. Use arrow keys to navigate
4. Press `Enter` on links/buttons
5. Listen for proper announcements

### Color Contrast
Use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/):
1. Pick foreground and background colors
2. Check ratio (must be 4.5:1 for text)
3. Verify both light and dark modes

### Automated Testing
1. Install [axe DevTools browser extension](https://www.deque.com/axe/devtools/)
2. Open DevTools
3. Go to axe DevTools tab
4. Click "Scan ALL of my page"
5. Review and fix issues

## Browser Testing

### Desktop
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

### Mobile
- iOS Safari (latest)
- Chrome Mobile (latest)
- Firefox Mobile (latest)

### Tools
- Chrome DevTools device emulation
- [BrowserStack](https://www.browserstack.com/) for real devices
- [Responsively App](https://responsively.app/) for responsive testing

## Performance Optimization

### 1. Measure Performance
```bash
npm run build
npm run preview
# Open DevTools Lighthouse tab, run audit
```

### 2. Optimize Images
- Use appropriate file formats (WebP, JPEG, PNG)
- Compress before uploading
- Use responsive images (`srcset`)

### 3. Code Splitting
- Lazy load components with `React.lazy()`
- Dynamic imports for heavy libraries
- Tree-shake unused code

### 4. Monitor Performance
- Use Lighthouse regularly
- Check Core Web Vitals
- Profile with React DevTools

## Git Workflow

### Basic Commands
```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Add new feature"

# Push to remote
git push origin main

# Pull latest changes
git pull origin main
```

### Best Practices
- Make meaningful commits
- Use descriptive commit messages
- Create feature branches
- Submit pull requests for review

## Environment Variables (if needed)

Create `.env.local` file:
```
VITE_API_URL=http://localhost:3000
VITE_PUBLIC_KEY=your_public_key
```

Use in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- --port 3001
```

### npm install Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check TypeScript version
npm list typescript

# Rebuild TypeScript
npx tsc --noEmit
```

### Build Fails
```bash
# Check for type errors
npm run build

# Fix linting errors
npm run lint -- --fix

# Clear dist folder and rebuild
rm -rf dist
npm run build
```

## VS Code Setup (Recommended)

### Useful Extensions
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Thunder Client (API testing)
- GitLens
- Error Lens

### Settings (`.vscode/settings.json`)
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "tailwindCSS.experimental.classRegex": [
    ["clsx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Web Accessibility](https://www.w3.org/WAI/fundamentals/)
- [MDN Web Docs](https://developer.mozilla.org/)

## Getting Help

1. Check existing issues on GitHub
2. Read error messages carefully (they're helpful!)
3. Search on Stack Overflow
4. Ask on Discord communities
5. Consult official documentation

---

Happy coding! 🚀
