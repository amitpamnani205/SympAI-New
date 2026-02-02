export const priorityRank = { high: 1, medium: 2, low: 3, none: 4 };

export const patients = {
  rahul: {
    name: "Rahul Verma",
    priority: "high",
    messages: [
      { from: "them", text: "Hello doctor" },
      { from: "me", text: "Tell me your symptoms" }
    ],
    report: {
      meta: "Age: 34 | Male",
      severity: "Medium – needs monitoring",
      symptoms: "Chest pain, fatigue",
      ai: "Generated from conversation",
      condition: "Early cardiac stress"
    }
  },
  anita: {
    name: "Anita Singh",
    priority: "low",
    messages: [
      { from: "them", text: "Good morning doctor" },
      { from: "me", text: "Tell me your symptoms" }
    ],
    report: {
      meta: "Age: 29 | Female",
      severity: "Low",
      symptoms: "Headache",
      ai: "Low risk",
      condition: "Migraine"
    }
  }
};


