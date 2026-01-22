# 🎯 GETTING STARTED GUIDE

## Your React Portfolio is Ready! 

Follow these simple steps to get your portfolio up and running.

---

## Step 1️⃣: Install Dependencies

Open a terminal in your project folder and run:

```bash
cd c:\MONA
npm install
```

**What this does:**
- Downloads all required packages (React, Vite, Tailwind, etc.)
- Sets up your development environment
- Takes 2-3 minutes (depending on internet speed)

**Expected output:**
```
added 500+ packages in 2 minutes
```

---

## Step 2️⃣: Start Development Server

Run this command:

```bash
npm run dev
```

**What this does:**
- Starts a local development server
- Your site opens automatically at http://localhost:3000
- Hot-reload enabled (changes appear instantly)

**Expected output:**
```
  VITE v5.0.2  ready in 234 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

---

## Step 3️⃣: Test Your Portfolio

In your browser at http://localhost:3000:

✅ **Test these features:**
- [ ] All sections visible (Hero, About, Skills, Projects, Contact, Footer)
- [ ] Sticky navigation works
- [ ] Dark/Light mode toggle (sun/moon icon) works
- [ ] Mobile menu works (if viewing on mobile or with device emulation)
- [ ] Tab key navigates through elements (keyboard accessibility)
- [ ] Clicking links works
- [ ] Form appears functional

---

## Step 4️⃣: Customize Your Content

### 4a. Update Hero Section
Edit: `src/components/Hero.tsx`

Find and change:
```tsx
<h1>Hi, I'm a Creative Developer</h1>
<p>I build beautiful, accessible, and performant web experiences...</p>
```

### 4b. Update About Section
Edit: `src/components/About.tsx`

- Change your introduction text
- Update statistics (projects, clients, years, commits)

### 4c. Update Skills
Edit: `src/components/Skills.tsx`

- Change skill categories and items
- List your actual technologies

### 4d. Add Your Projects
Edit: `src/components/Projects.tsx`

Replace dummy projects with your real projects:
- Update titles
- Update descriptions
- Update tags
- Update live demo links
- Update GitHub links

### 4e. Update Contact Info
Edit: `src/components/Contact.tsx`

- Change email address
- Update social media links
- Customize contact information

---

## Step 5️⃣: Customize Colors (Optional)

Edit: `tailwind.config.js`

Find this section:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // Change this color
    600: '#0284c7',  // And this
    // ... other shades
  },
}
```

Change to your preferred colors!

---

## Step 6️⃣: Build for Production

When ready to deploy:

```bash
npm run build
```

**What this does:**
- Creates optimized production build
- Minifies code and CSS
- Generates files in `dist/` folder
- Takes ~30 seconds

---

## Step 7️⃣: Preview Production Build

Test the production version locally:

```bash
npm run preview
```

Visit http://localhost:4173 to see your production build.

---

## Step 8️⃣: Deploy to Web

### Option A: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your site goes live automatically!

### Option B: Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option C: GitHub Pages

1. Push code to GitHub
2. Go to Repository Settings → Pages
3. Set source to `gh-pages` branch
4. Your site is live!

**See DEPLOYMENT.md for detailed instructions.**

---

## 📁 Key Files to Know

| File | What to Edit | When |
|------|-------------|------|
| `src/components/Hero.tsx` | Your intro | First |
| `src/components/About.tsx` | About you | First |
| `src/components/Skills.tsx` | Your skills | First |
| `src/components/Projects.tsx` | Your projects | First |
| `src/components/Contact.tsx` | Your contact info | First |
| `tailwind.config.js` | Colors & fonts | Optional |
| `index.html` | Page title & meta | Optional |

---

## 🚨 Troubleshooting

### "npm install" fails
```bash
npm cache clean --force
npm install
```

### Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### Page doesn't reload when I edit files
- Make sure you're in the project folder
- Check terminal for errors
- Try stopping (Ctrl+C) and restarting `npm run dev`

### Dark mode toggle doesn't work
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh the page
- Open DevTools and check console for errors

### Build fails
```bash
npm run lint -- --fix
npm run build
```

---

## ⌨️ Keyboard Navigation Test

Press these keys to test accessibility:

| Key | What happens |
|-----|--------------|
| `Tab` | Move to next element |
| `Shift+Tab` | Move to previous element |
| `Enter` | Activate buttons/links |
| `Escape` | Close mobile menu |
| `Space` | Toggle buttons |

**✅ You should always see a blue outline (focus indicator) on the current element**

---

## 📱 Mobile Testing

1. Open browser
2. Press `F12` (DevTools)
3. Click responsive design mode icon
4. Select iPhone or Android
5. Test navigation and form

✅ **Everything should work and be readable!**

---

## 🔍 Performance Check

In browser DevTools:

1. Press `F12`
2. Go to "Lighthouse" tab
3. Click "Analyze page load"
4. Should score 95+ on all metrics

---

## ♿ Accessibility Check

Install [axe DevTools](https://www.deque.com/axe/devtools/):

1. Add Chrome extension
2. Open DevTools (F12)
3. Go to "axe DevTools" tab
4. Click "Scan ALL of my page"
5. Should show 0 critical/major issues

---

## 📚 Documentation Reference

When you need help, check these files:

| Document | For |
|----------|-----|
| README.md | Overview of features |
| SETUP_INSTRUCTIONS.md | Installation & customization |
| DEVELOPMENT.md | How to develop & debug |
| DEPLOYMENT.md | How to deploy |
| ACCESSIBILITY_REPORT.md | WCAG compliance details |
| QUICK_REFERENCE.md | Quick lookup |

---

## ✨ Common Customizations

### Change Page Title
Edit: `index.html`
```html
<title>Your Name - Portfolio</title>
```

### Add Your Avatar
In `src/components/Hero.tsx`, replace:
```tsx
<span className="text-4xl">👋</span>
```
With your image:
```tsx
<img src="your-avatar.jpg" alt="Your name" />
```

### Add a New Section
1. Create component in `src/components/MySection.tsx`
2. Export it in `src/components/index.ts`
3. Import in `src/App.tsx`
4. Add to the main content

### Change Font
Edit: `tailwind.config.js`
```javascript
fontFamily: {
  sans: ['Your Font Name', 'sans-serif'],
}
```

---

## 🎯 Checklist for Launch

Before deploying:

- [ ] All content updated with your information
- [ ] Colors match your brand
- [ ] Projects added to portfolio
- [ ] Contact information correct
- [ ] Tested on mobile phone
- [ ] Keyboard navigation works (Tab key)
- [ ] All links working
- [ ] Dark/light mode works
- [ ] Contact form submits
- [ ] Lighthouse score checked
- [ ] Accessibility audit passed

---

## 🚀 Timeline

**15 minutes:** Install & see it running
**1 hour:** Customize your information
**1 day:** Add all your projects and polish
**Ready to deploy:** Push live!

---

## 💡 Pro Tips

1. **Use VS Code** - Install "Tailwind CSS IntelliSense" extension
2. **Chrome DevTools** - F12 for debugging and mobile testing
3. **React DevTools** - Install browser extension to inspect components
4. **Lighthouse** - Check performance regularly
5. **Test on Real Phone** - Don't just use browser device emulation

---

## 🎨 Design Tips

- Keep text readable (don't make fonts too small)
- Use the provided button styles (`.btn-primary`, `.btn-secondary`)
- Keep dark/light mode in mind (test both)
- Don't remove focus indicators (they're important!)
- Keep animations smooth and quick

---

## 📞 Still Need Help?

1. **Check the Docs** - Read relevant .md file
2. **Check DevTools** - Open F12 and look for errors
3. **Search Online** - Stack Overflow with "react" tag
4. **Ask Community** - Reddit r/reactjs, Discord servers

---

## ✅ You're Ready!

Everything you need is set up and documented. 

**Next step:** Run `npm install` and `npm run dev`

Your professional portfolio awaits! 🚀

---

**Questions? Check SETUP_INSTRUCTIONS.md or DEVELOPMENT.md**

---

**Happy coding!** 💻✨
