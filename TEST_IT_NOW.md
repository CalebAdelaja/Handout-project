# 🚀 TEST IT NOW - Super Simple Guide

## ⚡ 3 Steps to Test Everything

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter
- OR right-click in your project folder → "Open in Terminal"

**Mac/Linux:**
- Open Terminal app

### Step 2: Run This Command

```bash
node test/mock-api-server.js
```

**That's it!** You should see:
```
==================================================
🚀 MOCK API SERVER RUNNING
==================================================

✅ Server: http://localhost:8080
✅ Frontend: http://localhost:8080
```

### Step 3: Open Your Browser

Go to: **http://localhost:8080**

## ✅ Now You Can Test Everything!

### Test Registration (No Errors!)
1. Click **"Register"** button
2. Fill the form:
   - Name: `John Doe`
   - Email: `john@test.com`
   - Password: `password123`
   - Select: **Student** or **Lecturer**
3. Click **"Register"**
4. ✅ **SUCCESS!** You'll see "Registration successful!"

### Test Login (No Errors!)
1. Click **"Login"** button
2. Enter:
   - Email: `any-email@test.com`
   - Password: `any-password`
   - Select user type
3. Click **"Login"**
4. ✅ **SUCCESS!** You'll be logged in!

### Test as Student
1. After login, you'll see **Student Dashboard**
2. Click **"Browse Handouts"**
3. ✅ See sample handouts!
4. Click **"View Details"** on any handout
5. Click **"Purchase Now"**
6. Fill payment form
7. Click **"Pay Now"**
8. ✅ **Payment successful!**
9. Go to **"My Purchases"**
10. ✅ See your purchases!

### Test as Lecturer
1. Register/Login as **Lecturer**
2. Click **"Upload Handout"**
3. Fill the form:
   - Title: `My Test Handout`
   - Course Code: `CS101`
   - Price: `5000`
   - Select a file (any PDF/DOC)
4. Click **"Upload Handout"**
5. ✅ **Success!** Handout uploaded!
6. Go to **"My Handouts"** → See your uploads
7. Go to **"Sales Report"** → See sales data

## 🎯 What Works

✅ **Registration** - Works perfectly!
✅ **Login** - Works with any email/password!
✅ **Browse Handouts** - See sample data!
✅ **Purchase** - Complete payment flow!
✅ **Upload** - Upload files!
✅ **Sales Reports** - View statistics!
✅ **All Pages** - Everything loads!

## 💡 Tips

- **Any email/password works** - The mock server accepts everything
- **Data resets** when you restart the server (that's normal)
- **Refresh page** if something doesn't load
- **Check browser console** (F12) if you see errors

## 🐛 If Something Doesn't Work

### "Cannot find module"
```bash
cd backend/nodejs
npm install
```

### "Port already in use"
- Close other programs using port 8080
- Or change PORT in `test/mock-api-server.js` (line 11)

### "Page not loading"
- Make sure server is running
- Check URL: `http://localhost:8080` (not `file://`)
- Try refreshing the page

## 🎉 Success!

If you can:
- ✅ Register without errors
- ✅ Login successfully
- ✅ See handouts
- ✅ Complete a purchase
- ✅ Upload a file

**Then everything is working!** 🎊

---

**Remember:** This is a MOCK server for testing. It doesn't save data permanently, but it lets you test EVERYTHING smoothly! 🚀






