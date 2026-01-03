# 📸 Visual Guide - Where to Type Commands

## 🖥️ Step-by-Step with Pictures (Text Version)

### Step 1: Open Terminal

**Windows:**
```
1. Press: Windows Key + R
2. Type: cmd
3. Press: Enter
```

You'll see a **black window** like this:
```
Microsoft Windows [Version ...]
(c) Microsoft Corporation. All rights reserved.

C:\Users\User>
```

**This black window is where you type commands!**

---

### Step 2: Go to Your Project Folder

In that black window, type:

```bash
cd "C:\Users\User\Desktop\Handout Project"
```

Press **Enter**.

You should see:
```
C:\Users\User\Desktop\Handout Project>
```

---

### Step 3: Start the Server

Type this EXACT command:

```bash
node test/mock-api-server.js
```

Press **Enter**.

You'll see:
```
==================================================
🚀 MOCK API SERVER RUNNING
==================================================

✅ Server: http://localhost:8080
✅ Frontend: http://localhost:8080

💡 Open http://localhost:8080 in your browser
```

**DON'T CLOSE THIS WINDOW!** Keep it open.

---

### Step 4: Open Browser

1. Open **Chrome**, **Firefox**, or **Edge**
2. Click the address bar at the top
3. Type: `http://localhost:8080`
4. Press **Enter**

---

## ✅ What You'll See

You'll see your website homepage!

Now you can:
- Click "Register" → Fill form → Click Register → ✅ Works!
- Click "Login" → Enter email/password → Click Login → ✅ Works!
- Browse handouts → ✅ Works!
- Everything works!

---

## ❓ Common Questions

### Q: Do I need to open common.js?
**A: NO!** You don't need to open any files. Just run the command.

### Q: Where do I type the command?
**A: In the terminal/command prompt (the black window)**

### Q: What if I get "node is not recognized"?
**A: You need to install Node.js first. Go to nodejs.org and download it.**

### Q: What if the server doesn't start?
**A: Make sure you're in the correct folder. Type `dir` (Windows) or `ls` (Mac) to see files.**

### Q: Can I close the terminal?
**A: NO! Keep it open while testing. Close it when you're done.**

---

## 🎯 Quick Reference

**Terminal Commands:**
```bash
# Go to project folder
cd "C:\Users\User\Desktop\Handout Project"

# Start server
node test/mock-api-server.js

# Stop server
Press Ctrl+C
```

**Browser:**
```
http://localhost:8080
```

---

## 🚨 Troubleshooting

### "node is not recognized"
→ Install Node.js from nodejs.org

### "Cannot find module"
→ Run: `cd backend/nodejs && npm install`

### "Port already in use"
→ Close other programs or restart computer

### Page doesn't load
→ Make sure server is running (check terminal window)

---

**Remember:** 
- ✅ Type commands in TERMINAL (black window)
- ✅ DON'T edit any files
- ✅ Just run the command and test in browser!






