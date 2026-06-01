# Firebase Setup Instructions

## Step-by-Step Guide to Connect Firebase to Veteran Meet

### Prerequisites
- A Firebase account (create one at https://firebase.google.com if you don't have one)
- Your Firebase project already created

---

## Step 1: Get Your Firebase Configuration

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Select Your Project**
   - Click on your project name (or create a new one if needed)

3. **Get Web App Configuration**
   - Click the **gear icon (⚙️)** next to "Project Overview" in the left sidebar
   - Select **"Project settings"**
   - Scroll down to **"Your apps"** section
   - If you don't have a web app yet:
     - Click the **`</>` (Web)** icon
     - Register your app with a nickname (e.g., "Veteran Meet Web")
     - Click **"Register app"**
   - You'll see your Firebase configuration object that looks like this:
     ```javascript
     const firebaseConfig = {
       apiKey: "AIzaSy...",
       authDomain: "your-project.firebaseapp.com",
       projectId: "your-project-id",
       storageBucket: "your-project.appspot.com",
       messagingSenderId: "123456789",
       appId: "1:123456789:web:abc123"
     };
     ```

4. **Copy Your Configuration**
   - Copy all the values from the config object

---

## Step 2: Enable Authentication

1. **Go to Authentication**
   - In Firebase Console, click **"Authentication"** in the left sidebar
   - Click **"Get started"** if you haven't enabled it yet

2. **Enable Sign-in Methods**
   - Click on the **"Sign-in method"** tab
   - Enable **"Email/Password"**:
     - Click on **"Email/Password"**
     - Toggle **"Enable"** to ON
     - Click **"Save"**

---

## Step 3: Enable Firestore Database

1. **Go to Firestore Database**
   - Click **"Firestore Database"** in the left sidebar
   - Click **"Create database"**

2. **Choose Security Rules**
   - Select **"Start in test mode"** (for development)
   - Click **"Next"**

3. **Choose Location**
   - Select a location closest to your users
   - Click **"Enable"**

---

## Step 4: Update Your Configuration File

1. **Open the config file**
   - Navigate to: `src/firebase/config.js`

2. **Replace the placeholder values**
   - Replace `YOUR_API_KEY` with your actual API key
   - Replace `YOUR_PROJECT_ID` with your actual project ID
   - Replace all other placeholder values with your actual Firebase config values

3. **Example:**
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC1234567890abcdefghijklmnop",
     authDomain: "veteran-meet-12345.firebaseapp.com",
     projectId: "veteran-meet-12345",
     storageBucket: "veteran-meet-12345.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```

---

## Step 5: Install Firebase Dependencies

Open your terminal in the project folder and run:

```bash
npm install firebase
```

---

## Step 6: Set Up Firestore Security Rules (Important!)

1. **Go to Firestore Database**
   - Click **"Firestore Database"** in Firebase Console
   - Click on the **"Rules"** tab

2. **Update Rules** (for development - update later for production)
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Allow read/write access to all documents (for development only)
       match /{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```
   - Click **"Publish"**

   **⚠️ Note:** These rules allow any authenticated user to read/write. Update for production!

---

## Step 7: Test the Connection

1. **Start your app**
   ```bash
   npm start
   ```

2. **Test Sign Up**
   - Try creating a new account
   - Check Firebase Console > Authentication > Users
   - You should see the new user

3. **Test Login**
   - Try logging in with the account you just created
   - It should work!

---

## Step 8: Verify Everything Works

1. **Check Authentication**
   - Firebase Console > Authentication > Users
   - Should show registered users

2. **Check Firestore**
   - Firebase Console > Firestore Database > Data
   - Should show user profiles, posts, events, etc.

---

## Troubleshooting

### Error: "Firebase: Error (auth/invalid-api-key)"
- **Solution:** Double-check your API key in `src/firebase/config.js`
- Make sure there are no extra spaces or quotes

### Error: "Firebase: Error (auth/domain-not-authorized)"
- **Solution:** In Firebase Console > Authentication > Settings > Authorized domains
- Make sure `localhost` is listed (it should be by default)

### Error: "Firebase: Error (permission-denied)"
- **Solution:** Check your Firestore security rules
- Make sure they allow authenticated users to read/write

### App not connecting to Firebase
- **Solution:** 
  1. Check browser console (F12) for errors
  2. Verify all config values are correct
  3. Make sure `npm install firebase` completed successfully
  4. Restart your development server (`npm start`)

---

## Next Steps

After setup is complete:
- ✅ User authentication will be handled by Firebase
- ✅ User data will be stored in Firestore
- ✅ All features will work with real database
- ✅ Data persists across sessions

---

## Security Best Practices (For Production)

1. **Update Firestore Rules:**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read: if request.auth != null;
         allow write: if request.auth != null && request.auth.uid == userId;
       }
       match /posts/{postId} {
         allow read: if request.auth != null;
         allow create: if request.auth != null;
         allow update, delete: if request.auth != null && 
           resource.data.userId == request.auth.uid;
       }
       // Add similar rules for events, etc.
     }
   }
   ```

2. **Enable App Check** (optional but recommended)
   - Firebase Console > App Check
   - Helps protect your backend resources

3. **Set up proper error handling**
   - Handle network errors gracefully
   - Show user-friendly error messages

---

## Need Help?

- Firebase Documentation: https://firebase.google.com/docs
- Firebase Support: https://firebase.google.com/support

