export type CareerOpening = {
  id: string;
  title: string;
  closingDate: string;
  description: string;
  qualifications: string[];
};

export const careerOpenings: CareerOpening[] = [
  {
    id: "instrumentation-engineer",
    title: "Instrumentation Engineer",
    closingDate: "August 30, 2026",
    description:
      "Lead instrumentation design, calibration planning, and commissioning support for industrial automation and safety projects across client sites in Nigeria.",
    qualifications: [
      "B.Eng or HND in Instrumentation, Electrical Engineering, or related discipline",
      "Minimum of 4 years experience in industrial instrumentation or process control",
      "Strong knowledge of calibration, loop checking, and commissioning workflows",
    ],
  },
  {
    id: "safety-systems-technician",
    title: "Safety Systems Technician",
    closingDate: "September 12, 2026",
    description:
      "Support installation, testing, and maintenance of fire and gas, shutdown, and safety monitoring systems for high-risk operational environments.",
    qualifications: [
      "OND, HND, or equivalent technical certification in electrical or control systems",
      "Experience working with safety systems, field devices, and preventive maintenance",
      "Ability to interpret wiring diagrams, P&IDs, and technical documentation",
    ],
  },
  {
    id: "automation-project-coordinator",
    title: "Automation Project Coordinator",
    closingDate: "September 20, 2026",
    description:
      "Coordinate automation project schedules, documentation, and stakeholder communication to keep engineering and field execution aligned from kickoff to closeout.",
    qualifications: [
      "Degree in engineering, project management, or related technical field",
      "At least 3 years of experience supporting engineering or industrial projects",
      "Strong reporting, scheduling, and client communication skills",
    ],
  },
];