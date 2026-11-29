# CTU Main Campus Enrollment System

A single-file enrollment web app for Cebu Technological University (Main Campus).
Students register, pick subjects and submit enrollment. The registrar/admin reviews
and approves or rejects requests. All data is saved in the browser (localStorage),
so no server or database is needed.

## Project Structure

```
ctu-enrollment-system/
├── assets/
│   └── icons/
│       └── favicon.svg
├── css/
│   └── style.css       # All styling
├── js/
│   ├── factory.js      # Factory pattern: EntityFactory
│   ├── singleton.js    # Singleton pattern: DataStore
│   └── app.js          # Main app logic (login, student, admin)
├── .gitignore
├── README.md
├── index.html          # Main page (open this file)
├── jsconfig.json
└── lessons.html        # Lessons page with Factory and Singleton demos
```

## How to Run

1. Download the folder.
2. Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox).

No installation or internet connection is required.

## Demo Accounts

| Role    | Username    | Password        |
|---------|-------------|-----------------|
| Admin   | `admin`     | `Admin@CTU2026` |
| Student | `jdelacruz` | `Student@123`   |

Use "Trouble logging in? Reset local data" on the login page to restore these defaults.

## Features

**Student**
- Register an account and log in
- View announcements and enrollment status on the dashboard
- Select subjects for their program and year level, then submit enrollment
- Track enrollment status (pending, approved, rejected)
- Print a Certificate of Registration once approved
- Edit profile and change password

**Admin**
- Dashboard with totals, enrollment by program and recent activity
- Manage students (add, view, edit, reset password, delete)
- Approve or reject enrollment requests, with remarks
- Manage courses/subjects and academic programs
- Post and delete announcements
- Change password, add admin accounts, reset all data

## Design Patterns Used

### Factory Pattern: `EntityFactory`

Builds every record in one place, so objects are not written out by hand in each function.

```js
EntityFactory.create('student', { username, password, name, program, yearLevel, contact });
EntityFactory.create('course', { code, title, units, program, yearLevel, schedule, room, slots });
EntityFactory.student({ ... });   // direct call also works
```

Supported types: `student`, `admin`, `course`, `program`, `enrollment`, `announcement`.
Each builder fills in defaults (unique ID, timestamps, status, school year, semester).
An unknown type throws an error.

### Singleton Pattern: `DataStore`

Guarantees only one database object exists for the whole app.

```js
const store = DataStore.getInstance();  // always the same instance
store.data;     // the database
store.save();   // write to localStorage
store.reset();  // restore the default demo data
```

## Data Storage

Data is stored in the browser under the localStorage key `ctu_ems_v1`.
Clearing browser data resets the system to the default seed data.

## Notes

- This is a demo application. Passwords are stored in plain text in localStorage,
  so it should not be used as-is for real student data.
- Academic Year: 2026-2027, 1st Semester.
