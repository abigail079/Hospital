# Medora Health – Hospital Appointment Management System

**Student full name:** Safiu Abigail Oluwafunmilayo  
**Batch:** CPISM12  
**Project title:** Hospital Appointment Management System

---

## 1. About the project

Medora Health is a simple web application for a small clinic that currently records
patient appointments manually. It lets a receptionist register patients, book
appointments, and see which appointments are pending, confirmed or completed,
all in one place.

The project is a learning prototype built with **React**. It uses **localStorage**
to keep data in the browser, so records are still there after the page is refreshed.
**Only fictional information should be used. Do not enter real patient or confidential data.**

## 2. Features

- Dashboard showing the total number of appointments and a summary by status
  (Pending, Confirmed, Completed)
- **Register Patient** form (full name, phone number, email address)
- **Book Appointment** form (patient name, date, time, reason for visit)
  - Only registered patients can be selected when booking
- Appointment list in a table layout
- Search appointments by patient name
- Filter appointments by status
- Update an appointment's status (Pending, Confirmed, Completed)
- Delete an appointment
- A clear message when there are no appointment records to show
- Data saved and loaded with localStorage
- Responsive design: works on phones, tablets and computers

## 3. Technologies used

- React (functional components and hooks: `useState`, `useEffect`)
- Vite (development tool)
- JavaScript (ES6), HTML and CSS
- Browser localStorage

## 4. How to run the application

**Requirements:** Node.js (version 18 or newer) and npm installed.

1. Open the project folder in a terminal.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the link shown in the terminal (usually `http://localhost:5173`) in your browser.

To create a production build, run `npm run build`.

## 5. How to use the application

1. The app starts empty. Click **Register patient** and fill in the patient's details.
2. Click **Book appointment**, choose a registered patient, then pick a date, time and reason for the visit.
3. New appointments start as **Pending**. Use the status dropdown on each row to change it to **Confirmed** or **Completed**.
4. Use the search box to find a patient by name and the status dropdown to filter the list.
5. Click the bin icon on a row to delete that appointment.
6. Refresh the page to confirm that your records are still there.

## 6. Project structure

```
src/
├── main.jsx                  Entry point (renders the app)
├── App.jsx                   Main component: holds the app state and CRUD functions
├── useLocalStorage.js        Custom hook that saves state to localStorage
├── utils.js                  Helper functions (date/time formatting, initials)
├── index.css                 Styling and responsive design
└── components/
    ├── Sidebar.jsx           Navigation menu
    ├── Stats.jsx             Dashboard summary cards
    ├── Modal.jsx             Popup used by the forms
    ├── PatientForm.jsx       Register patient form
    ├── AppointmentForm.jsx   Book appointment form
    ├── AppointmentList.jsx   Appointment table with search, filter, status and delete
    └── PatientList.jsx       Table of registered patients
```

## 7. React concepts demonstrated

- **Components and props:** the interface is split into small reusable components
- **State (`useState`):** stores patients, appointments, the current page and form inputs
- **Controlled forms:** form inputs are controlled by React state
- **Lists with `map()`:** patients and appointments are displayed dynamically
- **Search and filter:** done with JavaScript array methods (`filter`)
- **CRUD operations:** Create (register and book), Read (lists and dashboard),
  Update (change status), Delete (remove appointment)
- **localStorage with `useEffect`:** data is saved and restored after a refresh

## 8. Screenshots

Add the screenshots here before submitting:

 ![Dashboard / main application page]![alt text](image.png)
- Patient registration form ![alt text](image-1.png)
- Appointment booking form ![alt text](image-2.png)
- Appointment list with search and filter ![alt text](image-3.png)
- Status update ![alt text](image-4.png)

## 9. Deployed application link

https://medora-health-abigail.netlify.app

## 10. Notes

- This is a prototype for learning. It must not be used to store real patient data.
- All data is stored only in the browser's localStorage, so clearing browser data removes the records.