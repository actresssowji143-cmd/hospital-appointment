const specialties = [
  { name: "Cardiologist", description: "Heart and blood vessels", doctors: ["Dr. Noah Brooks", "Dr. Aisha Carter", "Dr. Daniel Reed"] },
  { name: "Dermatologist", description: "Skin, hair, and nails", doctors: ["Dr. Grace Thompson", "Dr. Mateo Garcia", "Dr. Hannah Lee"] },
  { name: "Neurologist", description: "Brain, nerves, and spinal cord", doctors: ["Dr. Isaac Bennett", "Dr. Chloe Adams", "Dr. Omar Hassan"] },
  { name: "Gastroenterologist", description: "Digestive system", doctors: ["Dr. Liam Foster", "Dr. Priya Nair", "Dr. Sofia Martinez"] },
  { name: "Endocrinologist", description: "Hormones, diabetes, and thyroid disorders", doctors: ["Dr. Evelyn Brooks", "Dr. Arjun Mehta", "Dr. Claire Murphy"] },
  { name: "Pulmonologist", description: "Lungs and breathing", doctors: ["Dr. Henry Collins", "Dr. Maya Singh", "Dr. Zoe Campbell"] },
  { name: "Nephrologist", description: "Kidneys", doctors: ["Dr. Samuel Price", "Dr. Leila Ahmed", "Dr. Peter Kim"] },
  { name: "Urologist", description: "Urinary system and male reproductive health", doctors: ["Dr. Ryan Cooper", "Dr. Nadia Khan", "Dr. Victor Chen"] },
  { name: "Gynecologist / OB-GYN", description: "Female reproductive health and pregnancy", doctors: ["Dr. Olivia Martin", "Dr. Sophia Chen", "Dr. Fatima Ali"] },
  { name: "Pediatrician", description: "Children's health", doctors: ["Dr. Amara Lewis", "Dr. Lucas Kim", "Dr. Emma Wilson"] },
  { name: "Geriatrician", description: "Older adults' health", doctors: ["Dr. Margaret Hill", "Dr. David Allen", "Dr. Ruth Parker"] },
  { name: "Orthopedist", description: "Bones, joints, and muscles", doctors: ["Dr. Ethan Cooper", "Dr. Priya Shah", "Dr. Marcus Bell"] },
  { name: "Rheumatologist", description: "Arthritis and autoimmune conditions", doctors: ["Dr. Nina Patel", "Dr. William Scott", "Dr. Sara Johnson"] },
  { name: "Oncologist", description: "Cancer care", doctors: ["Dr. Michael Young", "Dr. Elena Rivera", "Dr. Joseph Turner"] },
  { name: "Psychiatrist", description: "Mental health and medication", doctors: ["Dr. Alex Morgan", "Dr. Rachel Green", "Dr. Kevin Wright"] },
  { name: "Psychologist", description: "Mental and behavioral health therapy", doctors: ["Dr. Taylor Brooks", "Dr. Jasmine Reed", "Dr. Eric James"] },
  { name: "Ophthalmologist", description: "Eyes and vision", doctors: ["Dr. Lily Evans", "Dr. Adrian Flores", "Dr. Megan Wood"] },
  { name: "ENT specialist", description: "Ears, nose, and throat", doctors: ["Dr. Gabriel Ward", "Dr. Alice Nguyen", "Dr. Thomas Baker"] },
  { name: "Allergist / Immunologist", description: "Allergies and immune disorders", doctors: ["Dr. Rebecca Hall", "Dr. Christopher Diaz", "Dr. Mina Park"] },
  { name: "Dentist", description: "Teeth and oral health", doctors: ["Dr. James Wilson", "Dr. Ana Torres", "Dr. Benjamin Clark"] },
  { name: "General physician / Primary-care doctor", description: "First contact for general health concerns and referrals", doctors: ["Dr. Maya Patel", "Dr. James Wilson", "Dr. Elena Rivera"] },
];

const availableTimes = ["9:00 AM", "10:30 AM", "11:45 AM", "1:15 PM", "2:30 PM", "3:45 PM"];
const appointmentForm = document.querySelector("#appointment-form");
const specialtySelect = document.querySelector("#specialty-select");
const doctorSelect = document.querySelector("#doctor-select");
const dateOptions = document.querySelector("#date-options");
const timeOptions = document.querySelector("#time-options");
const errorMessage = document.querySelector("#patient-error");
const selection = { specialty: specialties[20], doctor: specialties[20].doctors[0], date: null, time: "" };

const dateLabel = (date, options) => new Intl.DateTimeFormat("en-US", options).format(date);

function renderSpecialties() {
  specialtySelect.replaceChildren(...specialties.map((specialty, index) => new Option(specialty.name, String(index))));
  specialtySelect.value = String(specialties.indexOf(selection.specialty));
  document.querySelector("#specialty-description").textContent = selection.specialty.description;
}

function renderDoctors() {
  doctorSelect.replaceChildren(...selection.specialty.doctors.map((doctor) => new Option(doctor, doctor)));
  doctorSelect.value = selection.doctor;
  updateSummary();
}

function renderDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index + 1);
    return date;
  });
  if (!selection.date || !dates.some((date) => date.toDateString() === selection.date.toDateString())) selection.date = dates[0];

  dateOptions.replaceChildren(...dates.map((date, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `date-option${date.toDateString() === selection.date.toDateString() ? " selected" : ""}`;
    button.setAttribute("aria-pressed", String(date.toDateString() === selection.date.toDateString()));
    button.setAttribute("aria-label", dateLabel(date, { weekday: "long", month: "long", day: "numeric" }));
    const weekday = index === 0 ? "Tomorrow" : dateLabel(date, { weekday: "short" });
    button.innerHTML = `<span>${weekday}</span><span>${dateLabel(date, { month: "short", day: "numeric" })}</span>`;
    button.addEventListener("click", () => {
      selection.date = date;
      renderDates();
      updateSummary();
    });
    return button;
  }));
}

function renderTimes() {
  timeOptions.replaceChildren(...availableTimes.map((time) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `time-option${time === selection.time ? " selected" : ""}`;
    button.textContent = time;
    button.setAttribute("aria-pressed", String(time === selection.time));
    button.addEventListener("click", () => {
      selection.time = time;
      renderTimes();
      updateSummary();
    });
    return button;
  }));
}

function updateSummary() {
  document.querySelector("#summary-department").textContent = selection.specialty.name;
  document.querySelector("#summary-doctor").textContent = selection.doctor || "Choose a doctor";
  document.querySelector("#summary-datetime").textContent = selection.date && selection.time
    ? `${dateLabel(selection.date, { month: "short", day: "numeric" })} · ${selection.time}`
    : selection.date
      ? `${dateLabel(selection.date, { month: "short", day: "numeric" })} · Choose a time`
      : "Choose a date and time";
}

specialtySelect.addEventListener("change", () => {
  selection.specialty = specialties[Number(specialtySelect.value)];
  selection.doctor = selection.specialty.doctors[0];
  document.querySelector("#specialty-description").textContent = selection.specialty.description;
  renderDoctors();
});

doctorSelect.addEventListener("change", () => {
  selection.doctor = doctorSelect.value;
  updateSummary();
});

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";
  if (!appointmentForm.reportValidity()) return;

  const patient = {
    name: document.querySelector("#patient-name").value.trim(),
    age: Number(document.querySelector("#patient-age").value),
    phone: document.querySelector("#patient-phone").value.trim(),
  };
  if (patient.phone.replace(/\D/g, "").length < 7) {
    errorMessage.textContent = "Enter a valid phone number with at least 7 digits.";
    document.querySelector("#patient-phone").focus();
    return;
  }
  if (!selection.date || !selection.time || !selection.doctor) {
    errorMessage.textContent = "Choose a doctor, date, and appointment time.";
    return;
  }

  const appointment = {
    ...patient,
    specialty: selection.specialty.name,
    doctor: selection.doctor,
    date: selection.date.toISOString(),
    time: selection.time,
    savedAt: new Date().toISOString(),
  };
  try {
    const existing = JSON.parse(localStorage.getItem("carewell-demo-requests") || "[]");
    localStorage.setItem("carewell-demo-requests", JSON.stringify([...existing, appointment]));
  } catch {
    errorMessage.textContent = "This browser could not save the demo booking. Please try another browser.";
    return;
  }

  const successDetails = document.querySelector("#success-details");
  successDetails.textContent = `${patient.name} · Age ${patient.age} · ${selection.specialty.name} with ${selection.doctor} · ${dateLabel(selection.date, { weekday: "long", month: "long", day: "numeric" })} at ${selection.time}. This demo saved the booking in this browser only.`;
  appointmentForm.hidden = true;
  const success = document.querySelector("#booking-success");
  success.hidden = false;
  success.scrollIntoView({ behavior: "smooth", block: "center" });
  document.querySelector("#book-another-button").focus({ preventScroll: true });
});

document.querySelector("#book-another-button").addEventListener("click", () => {
  appointmentForm.reset();
  errorMessage.textContent = "";
  selection.specialty = specialties[20];
  selection.doctor = selection.specialty.doctors[0];
  selection.time = "";
  selection.date = null;
  renderSpecialties();
  renderDoctors();
  renderDates();
  renderTimes();
  updateSummary();
  document.querySelector("#booking-success").hidden = true;
  appointmentForm.hidden = false;
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
  specialtySelect.focus({ preventScroll: true });
});

renderSpecialties();
renderDoctors();
renderDates();
renderTimes();
updateSummary();