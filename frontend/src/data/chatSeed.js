export const chatHistory = [
  {
    id: "1",
    title: "Recurring headaches consultation",
    date: "Jan 30, 2026",
    preview: "I've been experiencing severe headaches for the past week..."
  },
  {
    id: "2",
    title: "Allergy symptoms discussion",
    date: "Jan 28, 2026",
    preview: "My seasonal allergies seem to be getting worse..."
  },
  {
    id: "3",
    title: "Sleep issues assessment",
    date: "Jan 25, 2026",
    preview: "I'm having trouble sleeping through the night..."
  },
  {
    id: "4",
    title: "Back pain evaluation",
    date: "Jan 20, 2026",
    preview: "Lower back pain after sitting for long periods..."
  }
];

export const aiResponses = {
  headache: {
    content: `I understand you're experiencing headaches. Based on your medical history showing mild hypertension, I'd like to ask a few follow-up questions:

1. How long have you been experiencing these headaches?
2. Can you describe the pain - is it throbbing, sharp, or dull?
3. Have you noticed any triggers, such as stress, bright lights, or certain foods?

This information will help me provide more specific guidance.`,
    tags: ["Clinical reasoning applied", "Risk-based follow-up"]
  },
  tired: {
    content: `Fatigue can have many causes. Considering your current medications and medical history, let me gather more information:

1. How many hours of sleep are you getting each night?
2. Has this fatigue been gradual or sudden onset?
3. Are you experiencing any other symptoms like shortness of breath or weight changes?

Your Metformin dosage might also be a factor we should consider.`,
    tags: ["Verified medical sources", "Clinical reasoning applied"]
  },
  default: {
    content: `Thank you for sharing that information. Based on what you've described and considering your medical profile, I'd like to explore this further.

Could you tell me:
1. When did you first notice these symptoms?
2. Are the symptoms constant or do they come and go?
3. On a scale of 1-10, how would you rate the severity?

This will help me provide more targeted health information.`,
    tags: ["Clinical reasoning applied"]
  }
};


