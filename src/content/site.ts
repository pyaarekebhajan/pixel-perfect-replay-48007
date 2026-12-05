import logoAsset from "@/assets/logo.asset.json";
import heroAsset from "@/assets/hero.asset.json";
import introductionAsset from "@/assets/intro.asset.json";
import roboticsAsset from "@/assets/robotics.asset.json";
import computerAsset from "@/assets/computer.asset.json";
import readingAsset from "@/assets/reading.asset.json";
import digitalAsset from "@/assets/digital.asset.json";
import musicAsset from "@/assets/football.asset.json";
import danceAsset from "@/assets/arts.asset.json";
import purRoadAsset from "@/assets/pur-road.asset.json";
import ramaViharAsset from "@/assets/rama-vihar.asset.json";
import closingAsset from "@/assets/closing.asset.json";

export type SchoolPhotoData = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

function photo(src: string, width: number, height: number, alt: string): SchoolPhotoData {
  return { src, width, height, alt };
}

export const campuses = [
  {
    id: "pur-road",
    name: "Britti School of Excellence, Pur Road",
    shortName: "Pur Road",
    range: "Playgroup to Grade 8",
    address: "RIICO Industrial Area, opposite Sumatax, Pur Road, Bhilwara 311001",
    phone: "+91 91193 00212",
    email: "support.bsoe@brittischool.com",
    mapUrl: "https://maps.app.goo.gl/8WFTcgEDD79fHrWA8",
    image: photo(
      purRoadAsset.url,
      1536,
      1024,
      "Three Britti students holding their certificates together.",
    ),
  },
  {
    id: "rama-vihar",
    name: "Britti Bloom, Rama Vihar",
    shortName: "Rama Vihar",
    range: "Playgroup to Grade 3",
    address: "Plot 1/414, 422, Rama Vihar, near D Mart, Sukhadiya Circle, Bhilwara 311001",
    phone: "+91 91193 00289",
    email: "support.rv@brittischool.com",
    mapUrl: "https://maps.app.goo.gl/q95Y5zcMjZjg8YS87",
    image: photo(
      ramaViharAsset.url,
      1536,
      1024,
      "Children playing together on a Britti Bloom campus playground.",
    ),
  },
] as const;

export type CampusId = (typeof campuses)[number]["id"];

type SchoolClassData = {
  id: string;
  label: string;
  band: "early" | "primary";
  campusIds: readonly CampusId[];
};

export const schoolClasses = [
  { id: "playgroup", label: "Playgroup", band: "early", campusIds: ["pur-road", "rama-vihar"] },
  { id: "nursery", label: "Nursery", band: "early", campusIds: ["pur-road", "rama-vihar"] },
  { id: "junior-kg", label: "Junior KG", band: "early", campusIds: ["pur-road", "rama-vihar"] },
  { id: "senior-kg", label: "Senior KG", band: "early", campusIds: ["pur-road", "rama-vihar"] },
  { id: "grade-1", label: "Grade 1", band: "primary", campusIds: ["pur-road", "rama-vihar"] },
  { id: "grade-2", label: "Grade 2", band: "primary", campusIds: ["pur-road", "rama-vihar"] },
  { id: "grade-3", label: "Grade 3", band: "primary", campusIds: ["pur-road", "rama-vihar"] },
  { id: "grade-4", label: "Grade 4", band: "primary", campusIds: ["pur-road"] },
  { id: "grade-5", label: "Grade 5", band: "primary", campusIds: ["pur-road"] },
  { id: "grade-6", label: "Grade 6", band: "primary", campusIds: ["pur-road"] },
  { id: "grade-7", label: "Grade 7", band: "primary", campusIds: ["pur-road"] },
  { id: "grade-8", label: "Grade 8", band: "primary", campusIds: ["pur-road"] },
] as const satisfies readonly SchoolClassData[];

export type SchoolClassId = (typeof schoolClasses)[number]["id"];

export const classFacts = {
  earlyYears: { classSize: 30, teacherCount: 2 },
  purRoadPrimary: { classSize: 32 },
  ramaViharPrimary: { classSize: 30, teacherCount: 2 },
} as const;

export function classesForCampus(campusId: CampusId) {
  return schoolClasses.filter((schoolClass) => schoolClass.campusIds.includes(campusId));
}

export function classOfferings(classId: SchoolClassId) {
  const schoolClass = schoolClasses.find((item) => item.id === classId);
  if (!schoolClass) return [];

  return campuses
    .filter((campus) => schoolClass.campusIds.includes(campus.id))
    .map((campus) => {
      const facts =
        schoolClass.band === "early"
          ? classFacts.earlyYears
          : campus.id === "pur-road"
            ? classFacts.purRoadPrimary
            : classFacts.ramaViharPrimary;

      return {
        campusId: campus.id,
        campusName: campus.name,
        classSize: facts.classSize,
        teacherCount: "teacherCount" in facts ? facts.teacherCount : null,
      };
    });
}

export function isValidIndianMobileNumber(value: string) {
  return /^[6-9][0-9]{9}$/.test(value);
}

export const site = {
  name: "Britti School of Excellence",
  location: "Bhilwara, Rajasthan",
  logo: photo(logoAsset.url, 1558, 771, "Britti School of Excellence logo"),
  navigation: [
    { label: "Our school", href: "/#our-school" },
    { label: "Learning", href: "/#learning" },
    { label: "Campuses", href: "/#campuses" },
    { label: "Admissions", href: "/admissions" },
  ],
  header: {
    navigationLabel: "Main navigation",
    mobileMenuLabel: "Menu",
    mobileMenuTitle: "Explore Britti",
    mobileMenuDescription: "Find the right place to begin.",
    enquireLabel: "Enquire",
    mobileEnquireLabel: "Enquire about admission",
  },
  home: {
    hero: {
      heading: "Where values meet excellence",
      introduction: "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
      enquireLabel: "Enquire about admission",
      visitLabel: "Plan a campus visit",
      image: photo(
        heroAsset.url,
        2048,
        1365,
        "Britti students jumping together outside a campus entrance.",
      ),
    },
    introduction: {
      heading: "Education today asks for more than academics",
      body: "Britti brings together a structured curriculum, experienced teachers and a clear value system, so children grow in knowledge and in character.",
      image: photo(
        introductionAsset.url,
        1536,
        1024,
        "Students working with a teacher in a computer learning space.",
      ),
    },
    classFinder: {
      heading: "Find your child's class",
      description: "Choose a class to see where it is offered and the class size.",
      tabsLabel: "Classes from Playgroup to Grade 8",
      campusLabel: "Campus",
      capacityTemplate: "{count} students per class",
      teachersTemplate: "{count} teachers",
      enquireLabel: "Enquire about this class",
    },
    learningSpaces: {
      heading: "Spaces to explore and learn",
      items: [
        {
          title: "Robotics and STEM lab",
          image: photo(
            roboticsAsset.url,
            1536,
            1024,
            "A student working on a small robotics project with a teacher nearby.",
          ),
        },
        {
          title: "Computer lab",
          image: photo(
            computerAsset.url,
            2426,
            2560,
            "Students using computers together in the computer lab.",
          ),
        },
        {
          title: "Reading",
          image: photo(
            readingAsset.url,
            2560,
            2560,
            "Students reading together from a book.",
          ),
        },
        {
          title: "Digital panel classrooms",
          image: photo(
            digitalAsset.url,
            2560,
            2182,
            "Students learning with their teacher and a digital classroom panel.",
          ),
        },
      ],
    },
    activities: {
      heading: "Sport, music, dance and art are part of the week",
      list: [
        "Football",
        "Cricket",
        "Basketball",
        "Badminton",
        "Pickleball",
        "Athletics",
        "Skating",
        "Chess",
        "Carrom",
        "Table tennis",
        "Indian and Western music",
        "Dance",
        "Art and craft",
      ],
      photos: [
        {
          image: photo(
            musicAsset.url,
            1541,
            1541,
            "A student playing drums during a music session.",
          ),
        },
        {
          image: photo(
            danceAsset.url,
            1536,
            1024,
            "Students stretching together during a movement activity.",
          ),
        },
      ],
    },
    campuses: {
      heading: "Two campuses in Bhilwara",
      mapLabel: "View on map",
      visitLabel: "Plan a campus visit",
    },
    care: {
      heading: "Safety and care",
      list: [
        "CCTV-enabled campuses",
        "Air-conditioned classrooms",
        "Air-conditioned buses for pick and drop",
      ],
    },
    closing: {
      heading: "Come and see the school",
      enquireLabel: "Enquire about admission",
      phoneHeading: "Call a campus",
      image: photo(
        closingAsset.url,
        2422,
        2560,
        "A student showing a robotics project at Britti School.",
      ),
    },
  },
  admissions: {
    title: "Begin with a conversation.",
    introduction: "Share a few details below. The school will contact you about your enquiry and a campus visit.",
    stepsHeading: "Three simple steps",
    steps: [
      {
        number: "01",
        title: "Send an enquiry",
        description: "Tell us your child's name, preferred campus and class.",
      },
      {
        number: "02",
        title: "The school contacts you",
        description: "A member of the school team follows up about your enquiry.",
      },
      {
        number: "03",
        title: "Visit the campus",
        description: "Meet the school and see the campus in person.",
      },
    ],
    form: {
      heading: "Tell us where to begin",
      description: "A few details are enough to start the conversation.",
      studentNameLabel: "Student name",
      parentNameLabel: "Parent name",
      mobileLabel: "Mobile number",
      mobilePlaceholder: "10-digit mobile number",
      mobileHint: "Enter a 10-digit Indian mobile number.",
      emailLabel: "Email (optional)",
      emailPlaceholder: "name@example.com",
      campusLabel: "Campus",
      campusPlaceholder: "Choose a campus",
      classLabel: "Class",
      classPlaceholder: "Choose a class",
      classDisabledPlaceholder: "Choose a campus first",
      consentLabel: "I agree to be contacted by the school about this enquiry by phone or WhatsApp.",
      submitLabel: "Send enquiry",
      validationMessage: "Please complete each required field and enter a valid 10-digit Indian mobile number.",
      previewNotice: "Preview only. This enquiry has not been sent.",
    },
  },
  whatsapp: {
    triggerLabel: "WhatsApp us",
    dialogTitle: "Choose a campus",
    dialogDescription: "Select a campus to open a WhatsApp message.",
    prefilledMessage: "Hello, I am interested in admission at {campus}. Please contact me.",
    numberStatus: "Number to be confirmed",
  },
  footer: {
    heading: "Get in touch",
    socialHeading: "Follow Britti",
    socialLinks: [
      { label: "Facebook", href: "https://www.facebook.com/share/1GSitbx1fc/" },
      { label: "Instagram", href: "https://www.instagram.com/brittibhilwara" },
      { label: "YouTube", href: "https://youtube.com/@brittigroupschool" },
    ],
    copyright: "© M/S Jai Memorial Educational Society / Britti School",
  },
} as const;