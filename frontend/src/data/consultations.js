export const consultations = {
  C001: {
    patient: {
      name: "Krupa Parmar",
      age: 20,
      gender: "Female",
      caseId: "C001",
      date: "12 Oct 2023",
      severity: "Mild"
    },
    summary: "Cold & throat infection",
    notes: [
      "Symptoms indicate a mild viral upper respiratory infection",
      "No signs of bacterial infection",
      "Condition is self-limiting"
    ],
    prescription: ["Paracetamol as needed", "Warm fluids and steam inhalation", "Adequate rest"],
    followup: ["Monitor symptoms for 3 days", "Visit clinic if condition worsens"],
    doctor: "AI Clinical Assistant"
  },
  C002: {
    patient: {
      name: "Digvi Parmar",
      age: 19,
      gender: "Female",
      caseId: "C002",
      date: "22 Nov 2023",
      severity: "Moderate"
    },
    summary: "Stomach pain & acidity",
    notes: ["Symptoms suggest gastric irritation", "No severe abdominal pain", "Likely diet-related"],
    prescription: ["Antacid syrup after meals", "Avoid spicy & oily food", "Small frequent meals"],
    followup: ["Review after 5 days", "Consult doctor if pain persists"],
    doctor: "AI Clinical Assistant"
  }
};

export const consultationsList = [
  {
    caseId: "C001",
    status: "Completed",
    timestamp: "12 Oct 2023 • 10:30 AM",
    summary: "Cold, sore throat, mild fever",
    createdBy: "AI Assistant"
  },
  {
    caseId: "C002",
    status: "Active",
    timestamp: "20 Oct 2023 • 04:15 PM",
    summary: "Headache and eye strain",
    createdBy: "Dr. Patel"
  }
];


