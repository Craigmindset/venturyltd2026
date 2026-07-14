export interface ServiceItem {
  title: string;
  description: string;
  slug: string;
}

const serviceTitles = [
  "Field Instrument Installation",
  "Instrument Calibration",
  "Control Valve Services",
  "Instrument Maintenance",
  "Loop Checking and Commissioning",
  "Factory Acceptance Test (FAT) & Site Acceptance Test (SAT)",
  "Functional Testing and Commissioning",
  "Instrument Troubleshooting",
  "Control Panel Design, Repairs and Maintenance",
  "Metering and Custody Transfer Systems",
  "Process Optimization",
  "Alarm Management",
  "Shutdown, Turnaround, and Maintenance (STAM)",
  "Training and Technical Support",
  "Instrumentation Design and Engineering",
  "Process Control System Engineering",
  "PLC Programming",
  "SCADA System Development",
  "DCS Engineering",
  "Safety Instrumented Systems (SIS)",
  "Fire and Gas Detection Systems",
];

const descriptions = [
  "Installation of transmitters, analyzers, control valves, switches, gauges, impulse tubing, and instrument supports according to engineering standards.",
  "Calibration and certification of process instruments to ensure measurement accuracy and compliance with industry standards.",
  "Sizing, selection, installation, calibration, testing, maintenance, and troubleshooting of control valves and actuators.",
  "Preventive, predictive, corrective, and shutdown maintenance of instrumentation and control systems.",
  "Verification of signal integrity from field devices to the control system, ensuring proper operation before plant startup.",
  "Testing control systems before delivery and after installation to verify compliance with project specifications.",
  "Validation of instrument functions, control logic, safety interlocks, and process sequences prior to plant operation.",
  "Diagnosis and repair of faulty instruments, communication networks, controllers, and process control systems.",
  "Engineering and assembly of PLC, DCS, marshaling, junction, and control panels for industrial facilities.",
  "Repairs and maintenance of flow metering systems used for accurate measurement of oil, gas, steam, and water during commercial transactions.",
  "Improving plant performance through control tuning, advanced process control, energy optimization, and operational efficiency improvements.",
  "Design and optimization of alarm systems to reduce nuisance alarms and improve operator response during abnormal situations.",
  "Planning and execution of instrumentation activities during scheduled plant shutdowns and turnarounds.",
  "Providing operator and maintenance training, technical consulting, and post-commissioning support.",
  "Design and specification of field instruments such as pressure, temperature, flow, and level transmitters, including instrument sizing, datasheets, hook-ups, and installation drawings.",
  "Design, configuration, and optimization of control systems such as Distributed Control Systems (DCS), Supervisory Control and Data Acquisition (SCADA), and Programmable Logic Controllers (PLC).",
  "Programming, testing, commissioning, and troubleshooting PLC-based control systems for industrial machinery and processes.",
  "Design and implementation of SCADA systems for remote monitoring, control, alarm management, and data acquisition.",
  "Configuration, commissioning, migration, and maintenance of DCS platforms used in continuous process industries such as oil and gas, petrochemicals, and power plants.",
  "Design, implementation, and maintenance of safety systems that protect personnel, equipment, and the environment through automatic shutdown during hazardous conditions.",
  "Engineering, installation, testing, and maintenance of fire detection, gas detection, and emergency shutdown systems.",
];

const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const services: ServiceItem[] = serviceTitles.map((title, index) => ({
  title,
  description: descriptions[index],
  slug: slugify(title),
}));
