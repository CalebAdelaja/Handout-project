# 🔧 Install Dependencies - Fix "Cannot find module 'express'"

## The Problem
You're seeing: `Error: Cannot find module 'express'`

This means the required packages are not installed yet.

## ✅ Solution: Install Dependencies

### Step 1: Go to the test folder

In your terminal, type:

```bash
cd "C:\Users\User\Desktop\Handout Project\test"
```

Press Enter.

### Step 2: Install dependencies

Type this command:

```bash
npm install express cors
```

Press Enter.

Wait for it to finish (it will take 10-30 seconds).

You'll see:
```
added 50 packages in 5s
```

### Step 3: Go back to project root

Type:

```bash
cd ..
```

Press Enter.

### Step 4: Now run your server

Type:

```bash
node test/mock-api-server.js
```

Press Enter.

---

## 🎯 Alternative: Install all at once

If the above doesn't work, try this:

### Option 1: Install in test folder
```bash
cd "C:\Users\User\Desktop\Handout Project\test"
npm install express cors multer
cd ..
node test/mock-api-server.js
```

### Option 2: Install in backend/nodejs (if you want full setup)
```bash
cd "C:\Users\User\Desktop\Handout Project\backend\nodejs"
npm install
cd ..\..\..
node test/mock-api-server.js
```

---

## ✅ What You Should See After Installation

When you run `node test/mock-api-server.js`, you should see:

```
==================================================
🚀 MOCK API SERVER RUNNING
==================================================

✅ Server: http://localhost:8080
```

**NOT** an error message!

---

## 🐛 Still Having Issues?

### If npm install fails:
- Make sure you're in the correct folder
- Check your internet connection
- Try: `npm install express cors --force`

### If you get permission errors:
- Right-click terminal → "Run as Administrator"
- Try again

---

**Once dependencies are installed, everything will work!** 🚀






