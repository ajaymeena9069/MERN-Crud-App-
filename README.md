How My Project Works
Ports Used:
Frontend: http://localhost:5173 (Vite React)

Backend: http://localhost:5000 (Express API)

Database: mongodb://localhost:27017

What Happens:
1. User Opens Website (localhost:5173)
React app loads

Shows user management dashboard

Makes API call to backend for user list

2. User Clicks "Add User"
Form opens in modal

User fills details (name, email, etc.)

Click "Create" button

Data sent to backend API (localhost:5000/api/users)

MongoDB saves the user

Table updates with new user

3. User Clicks Edit (✏️ icon)
Form opens with existing data

User modifies details

Click "Update" button

API updates user in MongoDB

Table updates

4. User Clicks Delete (🗑️ icon)
Confirmation dialog appears

Click "Delete"

API removes user from MongoDB

Table refreshes

Technology Flow:
text
Browser (5173) → React UI → API Calls → Express Server (5000) → MongoDB
                      ↑                                    ↓
                  Shows Data ←─── Gets Response ←─── Database Operations
Files That Run:
frontend/ → npm run dev → Starts React on port 5173

backend/ → npm run dev → Starts API on port 5000

MongoDB runs separately
