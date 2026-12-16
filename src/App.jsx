import { useState } from "react";
import useLocalStorage from "./useLocalStorage";
import Sidebar from "./components/Sidebar";
import Modal from "./components/Modal";
import Stats from "./components/Stats";
import PatientForm from "./components/PatientForm";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import PatientList from "./components/PatientList";

export default function App() {
const [patients, setPatients] = useLocalStorage("cp_patients", []);
const [appointments, setAppointments] = useLocalStorage("cp_appointments", []);
const [view, setView] = useState("Overview");
const [modal, setModal] = useState(null); 
const addPatient = (patient) => {
setPatients([...patients, patient]);
setModal(null);
setView("Patients");
};

const addAppointment = (appointment) => {
setAppointments([...appointments, appointment]);
setModal(null);
setView("Appointments");
};

const changeStatus = (id, status) => {
setAppointments(appointments.map((a) => (a.id === id ? { ...a, status } : a)));
};

const deleteAppointment = (id) => {
if (window.confirm("Delete this appointment?")) {
setAppointments(appointments.filter((a) => a.id !== id));
}
};
const today = new Date().toLocaleDateString("en-US", {
weekday: "long",
month: "long",
day: "numeric",
  });
const list = (
<AppointmentList
appointments={appointments}
onStatusChange={changeStatus}
onDelete={deleteAppointment}
/>
);

return (
<div className="layout">
<Sidebar view={view} setView={setView} />

<main className="main">
<header className="top">
<div>
<small>{today}</small>
<h1>{view === "Overview" ? "Appointment dashboard" : view}</h1>
</div>
<div className="actions">
<button className="btn" onClick={() => setModal("patient")}>
Register patient
</button>
<button className="btn primary" onClick={() => setModal("appointment")}>
 + Book appointment   
</button>
</div>
</header>
{view === "Overview" && (
<>
<section className="welcome">
  <div>
    <small className="welcome-tag">● Clinic at a glance</small>
    <h2>Welcome to Medora Health</h2>
    <p> ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـ  ✅</p>
    <p>Register patients, schedule visits, and keep track of your clinic's appointments in one place.</p>
  </div>
</section>
            <Stats appointments={appointments} />
            {list}
          </>
        )}

        {view === "Appointments" && list}
        {view === "Patients" && <PatientList patients={patients} />}

        <footer>
          Medora Health · Hospital Appointment Management . Nigeria . 💊
        </footer>
      </main>

      {modal === "patient" && (
        <Modal title="Register patient" onClose={() => setModal(null)}>
          <PatientForm onSave={addPatient} />
        </Modal>
      )}

      {modal === "appointment" && (
        <Modal title="Book appointment" onClose={() => setModal(null)}>
          <AppointmentForm patients={patients} onSave={addAppointment} />
</Modal>
      )}
    </div>
  );
}