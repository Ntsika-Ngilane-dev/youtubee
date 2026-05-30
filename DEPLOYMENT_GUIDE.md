# 🚀 FakeTube Deployment Guide

Your YouTube clone is ready for deployment! Choose one of these methods:

## Method 1: Netlify Drag & Drop (Quickest - 2 minutes)

1. **Build the project** (already done - `dist/` folder exists)
2. **Go to** [https://app.netlify.com/](https://app.netlify.com/)
3. **Sign up/Login** to Netlify
4. **Drag & drop** the `dist/` folder onto the page
5. **Done!** You'll get a live link instantly

**Pros:** Super fast, no configuration needed  
**Cons:** No automatic rebuilds when you push code changes

---

## Method 2: GitHub + Netlify (Recommended - 5 minutes)

### Step 1: Create GitHub Repository
1. Go to [https://github.com/new](https://github.com/new)
2. **Repository name:** `FakeTube` (or your choice)
3. **Description:** "YouTube homepage clone built with React + Vite"
4. Choose **Public** (allows anyone to see your code)
5. **Create repository**

### Step 2: Push Code to GitHub
In your terminal:
```bash
cd c:\Users\Arwe\Documents\youtubee

# Add GitHub remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/FakeTube.git

# Rename branch to main (GitHub default)
git branch -M main

# Push code
git push -u origin main
```

### Step 3: Connect to Netlify
1. Go to [https://app.netlify.com/](https://app.netlify.com/)
2. Click **"New site from Git"**
3. Choose **GitHub** as provider
4. Authorize Netlify to access GitHub
5. Select the `FakeTube` repository
6. **Build settings** (use these):
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click **"Deploy site"**

### Step 4: Get Your Live Link
Once deployment completes, Netlify gives you a URL like:
- `https://your-random-name.netlify.app/`

**Advantages:**
- Automatic rebuilds on code push
- Custom domain support
- Easy to manage deployment
- **THIS IS THE RECOMMENDED METHOD FOR YOUR ASSIGNMENT**

---

## Verify Your Deployment

After getting your live link:
1. ✅ Test the navbar (search should work)
2. ✅ Test dark mode toggle
3. ✅ Test sidebar collapse
4. ✅ Scroll through video grid
5. ✅ Refresh page (dark mode should persist!)

---

## Troubleshooting

### "Build failed" error
- Check that `package.json` exists in root
- Verify `npm run build` works locally first
- Check Netlify build logs for specific errors

### Website shows "404" or "Not Found"
- Ensure publish directory is set to `dist`
- Rebuild on Netlify dashboard (Deploy button → Trigger deploy)

### Search/Dark mode not working
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for JavaScript errors
- Verify all component files exist in `src/components/`

---

## Project Structure Reminder
```
FakeTube/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── TopNavbar.jsx
│   │   ├── VideoCard.jsx
│   │   └── VideoGrid.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── vite.config.js
└── dist/ (generated after npm run build)
```

---

## Success Checklist ✅

- [ ] Code pushed to GitHub (or Netlify drag & drop complete)
- [ ] Website deployed and has a live URL
- [ ] All features working (navbar, dark mode, sidebar, search, video grid)
- [ ] Responsive design tested on mobile/tablet
- [ ] Dark mode persistence verified (refresh page test)
- [ ] No console errors in browser DevTools

Once complete, you're ready for the Loom video recording!

See **LOOM_GUIDE.md** for video recording instructions.
