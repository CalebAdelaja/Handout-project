# How to Test the Frontend - Simple Guide

## 🚀 Quick Start - Test Everything in 3 Steps

### Step 1: Start the Test Server

**On Windows:**
```bash
# Double-click this file:
test/start-test-server.bat

# OR run in terminal:
node test/mock-api-server.js
```

**On Mac/Linux:**
```bash
# Make it executable first:
chmod +x test/start-test-server.sh

# Then run:
./test/start-test-server.sh

# OR simply:
node test/mock-api-server.js
```

### Step 2: Open Your Browser

Open this URL: **http://localhost:8080**

### Step 3: Test Everything!

Now you can test ALL features without any errors:

✅ **Register** - Click "Register" and create an account (it will work!)
✅ **Login** - Login with any email/password (it will work!)
✅ **Browse Handouts** - See sample handouts
✅ **Purchase** - Complete purchase flow
✅ **Upload** - Upload handouts (as lecturer)
✅ **View Sales** - See sales reports
✅ **Admin Panel** - Manage users

## 🎯 What You Can Test

### As a Student:
1. Go to **Register** → Create account → Select "Student"
2. Fill in: Name, Email, Password, Matric Number
3. Click Register → ✅ Success! (No errors!)
4. Go to **Login** → Use your email/password
5. You'll see the **Student Dashboard**
6. Click **Browse Handouts** → See available handouts
7. Click **View Details** on any handout
8. Click **Purchase Now** → Fill payment form
9. Click **Pay Now** → ✅ Payment successful!
10. Go to **My Purchases** → See your purchases
11. Click **Download** → Download handout

### As a Lecturer:
1. Register as **Lecturer**
2. Login → See **Lecturer Dashboard**
3. Click **Upload Handout**
4. Fill form: Title, Course Code, Price, etc.
5. Select a file (PDF, DOC, DOCX)
6. Click **Upload Handout** → ✅ Success!
7. Go to **My Handouts** → See your uploads
8. Click **View Sales** → See sales reports

### As Admin:
1. Register as any type
2. In the mock server, admin features work automatically
3. Go to **Admin Dashboard** (if you have admin account)
4. See **Manage Users** → View all users
5. See **Pending Approvals** → Approve users

## 📝 Test Scenarios

### Scenario 1: Complete Student Flow
```
1. Register as Student
2. Login
3. Browse Handouts
4. View Handout Details
5. Purchase Handout
6. View My Purchases
7. Download Handout
```

### Scenario 2: Complete Lecturer Flow
```
1. Register as Lecturer
2. Login
3. Upload Handout
4. Set Price and Deadline
5. View My Handouts
6. Check Sales Report
```

### Scenario 3: Complete Admin Flow
```
1. Login as Admin
2. View Dashboard
3. Check Pending Approvals
4. Approve Users
5. Manage Users
```

## 🎨 What's Working

✅ All pages load correctly
✅ All forms work
✅ All buttons work
✅ Navigation works
✅ API calls return mock data (no errors!)
✅ File uploads work
✅ Payment flow works
✅ All user roles work

## ⚠️ Important Notes

1. **This is for testing only** - The mock server doesn't save data permanently
2. **Refresh the page** - If something doesn't work, refresh
3. **Use any email/password** - The mock server accepts anything
4. **Data resets** - When you restart the server, data resets

## 🐛 Troubleshooting

### "Cannot connect" error
- Make sure the server is running
- Check if port 8080 is available
- Try: `http://localhost:8080` (not 127.0.0.1)

### "Page not found" error
- Make sure you're accessing `http://localhost:8080`
- Don't use `file://` protocol

### "API Error" in console
- This is normal - the mock server handles it
- Check browser console for details
- Refresh the page

### Server won't start
- Make sure Node.js is installed: `node --version`
- Install dependencies: `cd backend/nodejs && npm install`
- Check if port 8080 is already in use

## 🎉 Success Indicators

You'll know it's working when:
- ✅ Pages load without errors
- ✅ Forms submit successfully
- ✅ You see success messages
- ✅ Navigation works smoothly
- ✅ No red error messages in browser console

## 📱 Test on Mobile

The mock server works on your local network too:
1. Find your computer's IP address
2. Access from phone: `http://YOUR_IP:8080`
3. Test responsive design!

## 🚀 Next Steps

Once frontend testing is complete:
1. Set up real database (Supabase)
2. Configure Firebase
3. Set up payment gateway
4. Deploy to production

---

**Remember:** The mock server makes everything work smoothly for testing. No database needed! 🎯






