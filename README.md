# Career Guidance Web App

A **web application** to help students and parents find information about colleges, eligibility, courses, scholarships, and campus facilities. The app also provides an **aptitude test** and generates scores to guide career decisions. It supports both **India and Abroad colleges**.

---

## 🛠️ Technologies Used

- **Frontend:** HTML, CSS, JavaScript  
- **Backend/Database:** Firebase Authentication & Firestore  
- **Domain:** Education  
- **Project Difficulty:** Medium

---

## 💻 Features

### Student Side

1. **Signup & Login**
   - Register as a student
   - Login with email/password
   - Name & email auto-filled on registration

2. **Location Selection**
   - Choose **India** or **Abroad**
   - Location saved in localStorage
   - Filters college list accordingly

3. **College List & Selection**
   - Display colleges based on location
   - Shows details: Name, Location, Fees, Ranking
   - Click college to go to College Registration

4. **College Registration**
   - Fill in full details: Phone, CGPA, SOP
   - Eligibility check based on CGPA
   - Saves registration to Firebase
   - Redirects to Aptitude Test if eligible

5. **Aptitude Test**
   - Multiple-choice questions (Verbal, Quantitative, General Knowledge)
   - Calculates score and saves to Firebase
   - Redirects to Test Completion Page

6. **Test Completion**
   - Shows final score
   - Buttons: Back to Dashboard / Logout

### Admin Side

1. **Admin Login**
   - Separate login page
   - Only authorized admin email can access

2. **Manage Colleges**
   - Add new colleges (Name, Location, Fees, Ranking, Eligibility)
   - View all colleges
   - Delete colleges

---

## 🗂️ Folder Structure

career-guidance-webapp/
│
├─ index.html # Student login
├─ signup.html # Student signup
├─ location.html # Location selection (India/Abroad)
├─ college-list.html # List of colleges
├─ college-registration.html # College registration form
├─ aptitude-test.html # Aptitude test page
├─ test-completion.html # Test result page
├─ admin.html # Admin login & college management
│
├─ css/
│ └─ style.css # Main stylesheet
│
├─ js/
│ └─ firebase.js # Firebase config & initialization
│
└─ README.md # Project documentation


---

## 🔧 Setup Instructions

1. **Clone the repository**  



Firebase Setup

Create a Firebase project

Enable Authentication (Email/Password)

Enable Firestore Database

Add your Firebase config in js/firebase.js

Admin Setup

Create an admin user in Firebase Authentication

Use the admin email/password to login on admin.html

Run Project

Open index.html in a browser

Signup/Login → Location → College List → Registration → Aptitude → Result

📝 Workflow

Student Signup/Login

Select Location (India/Abroad)

View Filtered College List

Select College → Register with details

Check Eligibility (CGPA/SOP)

Take Aptitude Test → Score saved

View Test Completion Page

Admin can add/remove colleges dynamically 
Features Implemented

Student login/signup with Firebase Authentication

Location selection and college filtering

College registration with eligibility check

Aptitude test with MCQs and score calculation

Test completion page showing result

Admin dashboard for college management

Firebase Firestore integration for data storage

🎯 Optional / Future Enhancements

Add college images or logos

Dynamic MCQs loaded from Firebase instead of hardcoded

Progress bar for aptitude test

Enhanced logging and analytics

✅ Conclusion

This project provides a complete workflow for career guidance:
students can find colleges, check eligibility, take an aptitude test, and view their results, while admins can manage colleges efficiently.

It’s fully functional and ready for submission.