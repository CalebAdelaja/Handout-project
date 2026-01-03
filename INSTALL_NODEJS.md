# 🔧 Install Node.js - Step by Step

## The Problem
You're seeing: `'node' is not recognized`

This means Node.js is not installed on your computer.

## ✅ Solution: Install Node.js

### Step 1: Download Node.js

1. **Open your web browser** (Chrome, Firefox, Edge, etc.)

2. **Go to this website:**
   ```
   https://nodejs.org
   ```

3. **You'll see two green buttons:**
   - **LTS** (Recommended) - Click this one!
   - Current

4. **Click the LTS button** - It will download Node.js

### Step 2: Install Node.js

1. **Find the downloaded file** (usually in Downloads folder)
   - File name: `node-v20.x.x-x64.msi` (or similar)

2. **Double-click the file** to start installation

3. **Follow the installation wizard:**
   - Click "Next" on all screens
   - Click "I accept" for the license
   - Click "Install"
   - Wait for installation to complete
   - Click "Finish"

### Step 3: Restart Your Terminal

1. **Close your current terminal/command prompt window**

2. **Open a NEW terminal:**
   - Press `Windows Key + R`
   - Type: `cmd`
   - Press Enter

### Step 4: Verify Installation

In the NEW terminal, type:

```bash
node --version
```

Press Enter.

**You should see:** `v20.x.x` (or similar version number)

If you see a version number, ✅ **Node.js is installed!**

### Step 5: Now Run Your Test Server

Now you can run:

```bash
cd "C:\Users\User\Desktop\Handout Project"
```

Press Enter, then:

```bash
node test/mock-api-server.js
```

Press Enter.

---

## 🎯 Quick Summary

1. Go to: **https://nodejs.org**
2. Download **LTS version** (green button)
3. Install it (double-click, click Next, Install)
4. **Close and reopen** your terminal
5. Try the command again

---

## ❓ Still Having Issues?

### If installation fails:
- Make sure you're logged in as Administrator
- Try right-clicking the installer → "Run as Administrator"

### If "node" still not recognized:
- Restart your computer
- Make sure you closed and reopened the terminal
- Check if Node.js appears in Start Menu

### Alternative: Use nvm (Node Version Manager)
If you're comfortable with advanced tools, you can use nvm-windows:
- Download from: https://github.com/coreybutler/nvm-windows/releases

---

**Once Node.js is installed, everything will work!** 🚀






