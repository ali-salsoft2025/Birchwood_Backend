/**
 * Seed website career openings.
 *
 *   node scripts/seed-jobs.js
 */
require("../config/loadEnv");
const Job = require("../Models/Job");
const { runStandalone } = require("../Helpers/seedConnection");

const SUMMARY_NOTE =
  "This job description is not intended to be all-inclusive. The employee may perform other related duties as negotiated to meet the ongoing needs of the organization.";

const JOBS = [
  {
    title: "Preschool Supervisor",
    department: "Leadership",
    organization: "The Birchwood Academy",
    employmentType: "FULL_TIME",
    location: "Campus",
    summary:
      "Oversee daily preschool operations, support staff development, and keep teaching and learning at a high standard.",
    description:
      "The preschool supervisor is responsible for overseeing the daily operations of a preschool program, ensuring high-quality teaching and learning, and supporting the professional development of staff. They will work closely with teachers, parents, and other colleagues to create a safe, nurturing, and stimulating learning environment for young children.",
    responsibilities: [
      "Provide leadership and supervision to the teaching staff, including hiring, training, and evaluating their performance.",
      "Ensure compliance with state and local regulations, as well as the preschool’s policies and procedures.",
      "Develop and implement the preschool’s curriculum, in collaboration with the teaching staff, that is developmentally appropriate, culturally responsive, and reflects best practices in early childhood education.",
      "Observe and evaluate classroom instruction to ensure that it aligns with the preschool’s curriculum, standards, and goals.",
      "Use data and assessments to track children’s progress and identify areas for improvement in instruction and curriculum.",
      "Foster a positive and supportive school culture that values diversity, equity, and inclusion.",
      "Communicate regularly with parents, including providing updates on their child’s progress and responding to concerns or questions.",
      "Develop and manage the preschool’s budget, in collaboration with the school director, and oversee the procurement of supplies and equipment.",
      "Attend professional development opportunities and stay current with research and best practices in early childhood education.",
    ].join("\n"),
    requirements: [
      "Bachelor’s degree in early childhood education, child development, or a related field. Master’s degree preferred.",
      "Relevant experience in a leadership role in a preschool or early childhood education setting.",
      "Knowledge of child development theories and best practices in early childhood education.",
      "Strong leadership and supervisory skills, with the ability to provide constructive feedback and support to staff.",
      "Excellent communication and interpersonal skills, with the ability to build positive relationships with parents, colleagues, and community partners.",
      "Strong organizational and time management skills, with the ability to prioritize responsibilities and meet deadlines.",
      "Familiarity with state and local regulations for preschool programs, and experience with program accreditation preferred.",
    ].join("\n"),
    workingConditions:
      "The preschool supervisor will work in a classroom setting, with some time spent in an office or meeting with parents or community partners. They will work a typical 8-hour workday, with occasional evening or weekend events.",
    physicalDemands:
      "The preschool supervisor will spend most of their workday on their feet, interacting with children and staff. They may need to lift and carry equipment, and must be able to bend, kneel, and sit on the floor.",
    summaryNote: SUMMARY_NOTE,
  },
  {
    title: "Preschool Nurse",
    department: "Health",
    organization: "The Birchwood Academy",
    employmentType: "PART_TIME",
    location: "Campus",
    summary:
      "Promote and maintain children’s health and wellbeing, working with families and teachers throughout the school day.",
    description:
      "The preschool nurse is responsible for promoting and maintaining the health and well-being of children enrolled in a preschool program. They will work closely with parents, teachers, and other healthcare professionals to ensure that children receive appropriate medical care and support, and will provide education and resources to promote healthy habits and prevent illness and injury.",
    responsibilities: [
      "Promote and maintain the health and well-being of enrolled children.",
      "Work closely with parents, teachers, and healthcare professionals on children’s care needs.",
      "Support appropriate medical care and day-to-day health guidance at school.",
      "Provide education and resources that promote healthy habits.",
      "Help prevent illness and injury in the preschool setting.",
    ].join("\n"),
    requirements: [
      "Relevant nursing qualification and authorization to practice as required.",
      "Experience supporting young children’s health in a school or early years setting preferred.",
      "Strong communication skills with families and colleagues.",
      "Calm, careful judgment in day-to-day health situations.",
    ].join("\n"),
    workingConditions:
      "The preschool nurse will work primarily on campus with children, teachers, and families. Hours follow a part-time schedule, with availability during the school day and as needed for health-related support.",
    physicalDemands:
      "The role may require standing for periods of time, moving between classrooms, kneeling or sitting at child height, and lifting light first-aid or medical supplies.",
    summaryNote: SUMMARY_NOTE,
  },
  {
    title: "Preschool Teacher",
    department: "Classroom",
    organization: "The Birchwood Academy",
    employmentType: "FULL_TIME",
    location: "Campus",
    summary:
      "Create a safe, nurturing Montessori classroom where young children learn, explore, and grow.",
    description:
      "The preschool teacher is responsible for creating a safe and nurturing environment for young children to learn and grow. They will develop and implement a curriculum that promotes cognitive, social, emotional, and physical development, while also fostering creativity, imagination, and a love of learning.",
    responsibilities: [
      "Create a safe and nurturing classroom environment for young children.",
      "Develop and implement a curriculum that supports cognitive, social, emotional, and physical development.",
      "Foster creativity, imagination, and a love of learning.",
      "Maintain a calm, prepared Montessori environment.",
      "Partner with families and colleagues for each child’s progress.",
    ].join("\n"),
    requirements: [
      "Qualification or training in early childhood or Montessori education preferred.",
      "Experience working with young children in a preschool or early years setting.",
      "Strong understanding of child development and classroom practice.",
      "Excellent communication and teamwork skills.",
    ].join("\n"),
    workingConditions:
      "The preschool teacher works in a classroom setting with young children throughout a typical school day, with occasional meetings, family events, or school activities outside regular hours.",
    physicalDemands:
      "Teachers spend much of the day on their feet, moving with children, sitting on the floor, bending and kneeling, and may need to lift light classroom materials.",
    summaryNote: SUMMARY_NOTE,
  },
  {
    title: "Preschool Class Aide/Assistant",
    department: "Classroom",
    organization: "The Birchwood Academy",
    employmentType: "FULL_TIME",
    location: "Campus",
    summary:
      "Support the lead teacher with classroom care, routines, and curriculum in a nurturing preschool setting.",
    description:
      "The preschool class aide/assistant is responsible for supporting the lead teacher in creating a safe and nurturing environment for young children to learn and grow. They will assist with classroom management and organization, and provide support in implementing the curriculum.",
    responsibilities: [
      "Support the lead teacher in creating a safe and nurturing classroom.",
      "Assist with classroom management and organization.",
      "Help implement the curriculum under the lead teacher’s guidance.",
      "Support daily routines and care of the prepared environment.",
      "Work closely with the lead teacher and the wider school team.",
    ].join("\n"),
    requirements: [
      "Interest in early childhood education and working with young children.",
      "Reliability, patience, and a calm manner in the classroom.",
      "Willingness to learn Montessori classroom routines and materials.",
      "Good communication and teamwork skills.",
    ].join("\n"),
    workingConditions:
      "The class aide/assistant works alongside the lead teacher in the classroom throughout the school day and supports routines, activities, and classroom care.",
    physicalDemands:
      "The role includes standing, moving with children, sitting on the floor, bending and kneeling, and carrying light classroom materials as needed.",
    summaryNote: SUMMARY_NOTE,
  },
  {
    title: "Preschool Front Desk Receptionist",
    department: "Administration",
    organization: "The Birchwood Academy",
    employmentType: "FULL_TIME",
    location: "Campus",
    summary:
      "Welcome families and visitors, keep accurate records, and support the school office day to day.",
    description:
      "The preschool front desk receptionist is responsible for providing excellent customer service to parents and visitors, maintaining accurate records, and supporting administrative tasks. They will be the first point of contact for families and will play a key role in creating a welcoming and supportive atmosphere for all who enter the preschool.",
    responsibilities: [
      "Provide excellent customer service to parents and visitors.",
      "Maintain accurate records and support administrative tasks.",
      "Act as the first point of contact for families entering the school.",
      "Help create a welcoming and supportive atmosphere at reception.",
      "Support day-to-day communication between families and the office.",
    ].join("\n"),
    requirements: [
      "Strong customer service and communication skills.",
      "Organization and attention to accurate record-keeping.",
      "Professional, warm manner with families and visitors.",
      "Comfort with basic office tools and administrative routines.",
    ].join("\n"),
    workingConditions:
      "The receptionist works at the school front desk during office hours, greeting families and visitors and supporting administrative tasks throughout a typical school day.",
    physicalDemands:
      "The role is primarily seated or standing at reception, with occasional walking around the office area and light lifting of files or office supplies.",
    summaryNote: SUMMARY_NOTE,
  },
];

const SEED_TITLES = JOBS.map((job) => job.title);

async function seedJobs() {
  if (!process.env.DB) {
    throw new Error("DB is not set in .env");
  }

  const removed = await Job.deleteMany({ title: { $in: SEED_TITLES } });
  if (removed.deletedCount) {
    console.log(`Removed ${removed.deletedCount} previously seeded jobs.`);
  }

  for (const job of JOBS) {
    await Job.create({
      ...job,
      status: "OPEN",
      closingOn: null,
    });
    console.log(`Created job: ${job.title}`);
  }

  console.log(`Seeded ${JOBS.length} career openings.`);
}

module.exports = { seedJobs };

if (require.main === module) {
  runStandalone(seedJobs)
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Failed to seed jobs:", err.message);
      process.exit(1);
    });
}
