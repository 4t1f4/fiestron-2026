import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";

import {
  UserRound,
  GraduationCap,
  Building2,
  Users,
  Crown,
  Wallet,
  Globe,
  FolderKanban,
  Camera,
  Sparkles,
  Palette,
  Truck,
  Handshake,
  Megaphone,
  ShieldCheck,
  Trophy,
  Cpu,
  Network,
  Plus,
  type LucideIcon,
} from "lucide-react";

import { initAbout } from "../../sections/About/about";

import "./council.css";


// TYPES


type Person = {
  name: string;
  role: string;
  description?: string;
  photo?: string;
};

type Department = {
  name: string;
  icon: LucideIcon;
  description: string;
  people: Person[];
};

type GroupSize =
  | "visionary"
  | "senior"
  | "coordinator"
  | "faculty"
  | "non-faculty"
  | "student";

type LeadershipGroup = {
  title: string;
  icon: LucideIcon;
  intro: string;
  size: GroupSize;
  people: Person[];
};


// HELPERS


const pad = (value: number) => String(value).padStart(2, "0");
const asset = (filename: string) => encodeURI(`/${filename}`);


// LEADERSHIP


const leadership: LeadershipGroup[] = [
  {
    title: "Visionaries",
    icon: Crown,
    intro:
      "The leadership shaping the vision and direction behind our institution.",
    size: "visionary",
    people: [
      {
        name: "Col. Prof. (Dr.) Hemlata K. Bagla",
        role: "Hon. Vice Chancellor, HSNC University, Mumbai",
        photo: asset("Dr.-Hemlata-Bagla.png"),
        description:
          "A distinguished academic with a Ph.D., F.I.C.C.E. and M.Sc., specialising in Nuclear and Radiochemistry, Biosorption, Biomonitoring, Biomedical Sciences, Nanosciences and Forensics. Her academic leadership and research contributions continue to inspire scientific excellence.",
      },
      {
        name: "Prof. (Dr.) Tejashree Shanbhag",
        role: "I/C Principal K.C. College",
        photo: asset("Dr.-Tejashree-V.-Shanbhag.png"),
        description:
          "An accomplished academic with a Ph.D., M.Phil., M.Sc. and B.Ed. Her research spans Endocrinology, Anticancer Studies, Environmental Science and Microbiology, including investigations into plastic-degrading microorganisms.",
      },
    ],
  },

  {
    title: "Vice Principals",
    icon: GraduationCap,
    intro:
      "Guiding academic excellence and supporting the people who make every initiative possible.",
    size: "senior",
    people: [
      {
        name: "Prof. (Dr.) Shalini R. Sinha",
        role: "Vice-Principal & Coordinator, Dept. of Mass Media",
        photo: asset("Dr.-Shalini-R.-Sinha.jpg"),
        description:
          "An academic leader and researcher with a Ph.D. and NET qualification. Her research interests include Indian English Fiction, Gender and Culture Studies. She is also the author of Critical Insights into Popular Fiction in Indian English and has contributed to research in Gender within Media.",
      },
      {
        name: "Prof. (Dr.) Rajesh Samant",
        role: "Vice-Principal",
        photo: asset("rajesh samant.jpg"),
        description:
          "An academic with a Ph.D. and M.Sc., whose research focuses on Electrochemistry, Environmental Chemistry and the removal and estimation of hazardous metal ions in food, vegetables and industrial effluents.",
      },
      {
        name: "Dr. Ritika Pathak",
        role: "Vice-Principal & Head, Dept. of B4 (BBI,BFM,BAF,BMS)",
        photo: asset("Dr.-Ritika-Pathak.jpg"),
        description:
          "A Ph.D. scholar with M.Com., PGCAM and NET qualifications. Her academic interests include General Management and Human Resources, with a special focus on Talent Management.",
      },
      {
        name: "Mr. Dilip R. Ramrakhiyani",
        role: "Vice-Principal, Junior College",
        photo: asset("Dilip-R.-Ramrakhiyani.png"),
        description:
          "An experienced educator with M.Sc. and B.Ed. qualifications. His academic interests include Biology and Genetics, contributing to the institution's academic and educational development.",
      },
    ],
  },

  {
    title: "Department Head",
    icon: Building2,
    intro:
      "Leading the department that drives technology, creativity and innovation.",
    size: "coordinator",
    people: [
      {
        name: "Dr. S. B. Muley",
        role: "Head, Department of Computer Science",
        photo: asset("SB-Muley.jpg"),
        description:
          "An Assistant Professor with an M.Sc. and Ph.D. in Statistics. His areas of expertise and research include Statistics, Applied Statistics, Biostatistics and Operations Research.",
      },
    ],
  },

  {
    title: "Faculty Advisors",
    icon: Users,
    intro: "The mentors guiding our ideas and supporting us at every step.",
    size: "faculty",
    people: [
      {
        name: "Ms. Beenarani Karutharan",
        role: "Convener - Fiestron, Asst. Professor, Department of Computer Science",
        photo: asset("Mrs.-Beena-S.-Karutharan.jpg"),
        description:
          "Convener of FIESTRON and Assistant Professor in the Department of Computer Science. With M.E. and B.E. qualifications in Electronics, her interests include Artificial Intelligence and Robotics.",
      },
      {
        name: "Dr. Geeta Brijwani",
        role: "Asst. Professor, Department of Computer Science",
        photo: asset("geeta-faculty.png"),
        description:
          "A Ph.D. holder with qualifications in Computer Science and Information Systems. Her research interests include Linux Operating Systems, Blockchain Networking, Cryptography and Security.",
      },
      
      {
        name: "Ms. Jovairia Ansari",
        role: "Asst. Professor, Department of Computer Science",
        photo: asset("joveria-faculty.png"),
        description:
          "An IT professional and educator with B.Sc. IT and M.Sc. IT qualifications. Her research interests include Big Data Analytics and emerging technologies.",
      },
      {
        name: "Ms. Shalini Maheshgauri",
        role: "Asst. Professor, Department of Computer Science",
        photo: asset("shalini-faculty.png"),
        description:
          "An academic with M.Phil. in Computer Science and MCM qualifications. Her research interests include Databases, Software Engineering and Green Technologies.",
      },
      {
        name: "Ms. Dhanashree Ingle",
        role: "Asst. Professor, Department of Computer Science",
        photo: asset("dhanashree-faculty.png"),
        description:
          "A qualified academic with MH-SET and UGC-NET credentials, contributing to teaching, academic guidance and the development of Computer Science students.",
      },
    ],
  },

  {
    title: "Non-Faculty",
    icon: Users,
    intro:
      "The dedicated people working behind the scenes to keep everything running smoothly.",
    size: "non-faculty",
    people: [
      {
        name: "Mr. Aditya Pandey",
        role: "Non-Faculty",
        photo: asset("aditya-nonf.png"),
      },
      {
        name: "Mr. Ashish Gawade",
        role: "Non-Faculty",
        photo: asset("ashish-nonf.png"),
      },
      {
        name: "Mr. Nitin Jitya",
        role: "Non-Faculty",
        photo: asset("nitin-nonf.png"),
      },
      {
        name: "Mr. Rakesh Sharma",
        role: "Non-Faculty",
        photo: asset("rakesh-nonf.png"),
      },
    ],
  },

  {
    title: "Core Committee",
    icon: Users,
    intro:
      "The student leaders turning ideas, planning and teamwork into reality.",
    size: "student",
    people: [
      {
        name: "Saad Ansari",
        role: "Core Member",
        photo: asset("saad-core.png"),
        description:
          "Bringing structure to planning, managing resources responsibly, and ensuring that creative ideas are backed by organised execution.",
      },
      {
        name: "Humaira Shaikh",
        role: "Core Member",
        photo: asset("humaira-core.png"),
        description:
          "Connecting people, coordinating on-ground operations, and ensuring every moment is captured while keeping communication and execution on track.",
      },
      {
        name: "Khushal Boricha",
        role: "Core Member",
        photo: asset("khushal-core.png"),
        description:
          "Driving outreach, maintaining smooth operations, and bringing creative concepts to life through effective planning and coordination.",
      },
      {
        name: "Gurveen Arora",
        role: "Core Member",
        photo: asset("gurveen-core.png"),
        description:
          "Creating welcoming experiences, overseeing essential arrangements, and ensuring seamless coordination across teams and live activities.",
      },
    ],
  },
];


// DEPARTMENTS


const departments: Department[] = [
  {
    name: "Accounts",
    icon: Wallet,
    description:
      "Managing income, expenses, and maintaining financial transparency for the fest.",
    people: [
      {
        name: "Zaid Shaikh",
        role: "Head",
        photo: asset("zaid-acc-head.png"),
        description:
          "Leading Accounts budgeting, expense tracking, and financial transparency for the fest.",
      },
      {
        name: "Sara Satani",
        role: "Co-Head",
        photo: asset("sara-acc-cohead.png"),
        description:
          "Supporting Accounts records, reimbursements, and financial coordination across teams.",
      },
    ],
  },
  {
    name: "Website Team",
    icon: Globe,
    description:
      "Building, designing, and maintaining the official Fiestron website.",
    people: [
      {
        name: "Atifa Sajida",
        role: "Head",
        photo: asset("atifa-web-head.png"),
        description:
          "Leading web architecture, frontend engineering, and smooth deployment of the Fiestron platform.",
      },
      {
        name: "Astha Pandey",
        role: "Co-Head",
        photo: asset("astha-web-cohead.jpeg"),
        description:
          "Collaborating on UI polish, interactive features, and live updates for the website.",
      },
    ],
  },

  {
    name: "Coverage",
    icon: Camera,
    description:
      "Capturing photos, videos, highlights, and managing media coverage for events.",
    people: [
      {
        name: "Ruchita Adepu",
        role: "Head",
        photo: asset("ruchi.png"),
        description:
          "Directing photo and video coverage, event highlights, and visual storytelling.",
      },
      {
        name: "Prachi Kamble",
        role: "Co-Head",
        photo: asset("prachi-cov-cohead.jpeg"),
        description:
          "Coordinating shoot schedules, media deliverables, and recap edits across events.",
      },
    ],
  },

  {
    name: "Admin",
    icon: FolderKanban,
    description:
      "Handling permissions, venue allocation, contracts, and official documentation.",
    people: [
      {
        name: "Taher Talawala",
        role: "Head",
        photo: asset("taher.png"),
        description:
          "Overseeing official approvals, venue bookings, and documentation for the fest.",
      },
      {
        name: "Alifiya Tarwadi",
        role: "Co-Head",
        photo: asset("alifiya.png"),
        description:
          "Assisting with paperwork, schedules, and administrative coordination across departments.",
      },
    ],
  },

  {
    name: "Decor",
    icon: Sparkles,
    description:
      "Designing immersive decorations matching event themes and managing creative resources.",
    people: [
      {
        name: "Aftab Shaikh",
        role: "Head",
        photo: asset("aftab-decor-head.jpeg"),
        description:
          "Leading theme decor concepts, installations, and creative setups across spaces.",
      },
      {
        name: "Tanishka Chaule",
        role: "Co-Head",
        photo: asset("tanishka-decor-cohead.jpeg"),
        description:
          "Managing decor materials, build execution, and venue transformation details.",
      },
    ],
  },

  {
    name: "Design",
    icon: Palette,
    description:
      "Creating brochures, flyers, social media posts, and defining the visual theme.",
    people: [
      {
        name: "Vedansi Patel",
        role: "Head",
        photo: asset("vedansi-design-head.png"),
        description:
          "Shaping the visual identity, posters, digital assets, and brand consistency.",
      },
      {
        name: "Hasti Gangani",
        role: "Co-Head",
        photo: asset("hasti-design-cohead.png"),
        description:
          "Supporting graphic production, social creatives, and layout execution across campaigns.",
      },
    ],
  },

  {
    name: "Hospitality",
    icon: Handshake,
    description:
      "Welcoming guests, managing seating, refreshments, and ensuring comfort.",
    people: [
      {
        name: "Kanishka Lonkar",
        role: "Head",
        photo: asset("kanishka-hospi-head.png"),
        description:
          "Leading guest reception, VIP care, and a welcoming experience for visitors.",
      },
      {
        name: "Sejal Kakad",
        role: "Co-Head",
        photo: asset("sejal-hospi-cohead.png"),
        description:
          "Managing seating arrangements, refreshments, and on-ground guest support.",
      },
    ],
  },

  {
    name: "Logistics",
    icon: Truck,
    description:
      "Handling on-ground requirements, equipment, and coordinating resource needs.",
    people: [
      {
        name: "Saurav Ram",
        role: "Head",
        photo: asset("saurav-log-head.jpeg"),
        description:
          "Leading resource planning, equipment movement, and on-ground operational readiness.",
      },
      {
        name: "Rakhi Behera",
        role: "Co-Head",
        photo: asset("rakhi-log-cohead.jpeg"),
        description:
          "Coordinating inventory, transport, and team supply requests throughout the fest.",
      },
    ],
  },

  {
    name: "Public Relations",
    icon: Network,
    description:
      "Building connections, driving campaigns, and strengthening sponsor ties.",
    people: [
      {
        name: "Isha Tale",
        role: "Head",
        photo: asset("isha.png"),
        description:
          "Leading external communications, media outreach, and partner relationships.",
      },
      {
        name: "Aarya Jaiswal",
        role: "Co-Head",
        photo: asset("aarya-pr-head.png"),
        description:
          "Supporting announcements, guest coordination, and public-facing messaging.",
      },
      
    ],
  },

  {
    name: "Marketing",
    icon: Megaphone,
    description:
      "Promoting the club, managing campaigns, and building sponsor relationships.",
    people: [
      {
        name: "Shriyanshi Yadav",
        role: "Head",
        photo: asset("shriyanshi-mar-head.png"),
        description:
          "Driving outreach strategy, promotional campaigns, and sponsor partnerships.",
      },
      {
        name: "Tanishq Khedekar",
        role: "Co-Head",
        photo: asset("tanishq-mar-cohead.jpeg"),
        description:
          "Executing promotions, audience engagement, and partner coordination.",
      },
    ],
  },

  {
    name: "Security",
    icon: ShieldCheck,
    description:
      "Crowd management, access control, safety, and emergency response.",
    people: [
      {
        name: "Krishna Mishra",
        role: "Head",
        photo: asset("krishna-secur-head.png"),
        description:
          "Overseeing crowd flow, access control, safety protocols, and emergency readiness.",
      },
      {
        name: "Chinmay Tajane",
        role: "Co-Head",
        photo: asset("chinmay-sec-cohead.jpeg"),
        description:
          "Coordinating perimeter checks, pass verification, and floor safety teams.",
      },
    ],
  },
  {
  name: "Sports",
  icon: Trophy,
  description:
    "Coordinating sports activities, equipment, and fair play during events.",
  people: [
    {
      name: "Raj Jadhav",
      role: "Head",
      photo: asset("raj-sports-head.jpeg"),
      description:
        "Leading sports activities, organizing equipment, and supporting fair play.",
    },
    {
      name: "Shravan Kadam",
      role: "Co-Head",
      photo: asset("shravan-sports-cohead.jpeg"),
      description:
        "Helping coordinate sports events, prepare equipment, and support participants.",
    },
  ],
},

  {
    name: "Technical",
    icon: Cpu,
    description:
      "Handling sound, lights, stage setup, and providing technical support.",
    people: [
      {
        name: "Shail Ghaywat",
        role: "Head",
        photo: asset("shail-tech-head.jpeg"),
        description:
          "Leading audio, lighting, stage systems, and live technical operations.",
      },
      {
  name: "Aditya Lokhande",
  role: "Co-Head",
  photo: asset("aditya-tech.png"),
  description: "Coordinating technical operations and keeping event equipment running smoothly.",
},
{
  name: "Sarvesh",
  role: "Co-Head",
  photo: asset("sarvesh.png"),
  description: "Helping the team solve technical issues and deliver seamless event support.",
},
    ],
  },

  
];


// HELPERS


function PhotoPlaceholder({
  name,
  photo,
  sizeClassName,
  children,
}: {
  name: string;
  photo?: string;
  sizeClassName?: string;
  children?: ReactNode;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  const showImage = Boolean(photo) && !imageFailed;

  return (
    <div
      className={`team-photo ${sizeClassName ?? ""} ${
        showImage ? "" : "team-photo--empty"
      }`}
    >
      {showImage ? (
        <img
          src={photo}
          alt={name}
          className="team-photo-image"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="team-photo-inner">
          <UserRound aria-hidden="true" />
          <span>PORTRAIT</span>
        </div>
      )}

      {children}
    </div>
  );
}


// PERSON CARD


function PersonCard({
  person,
  size,
  isLead = false,
  isOpen,
  onToggle,
}: {
  person: Person;
  size: GroupSize;
  isLead?: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const descriptionId = useId();

  // The Non-Faculty team never shows individual descriptions.
  const description =
    size === "non-faculty" ? undefined : person.description;

  const hasDescription = Boolean(description);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!hasDescription) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  const classes = [
    "team-person-card",
    `team-person-card--${size}`,
    isLead ? "team-person-card--convener" : "",
    hasDescription ? "has-description" : "",
    isOpen ? "is-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      className={classes}
      data-person-card={hasDescription ? "" : undefined}
      tabIndex={hasDescription ? 0 : undefined}
      aria-describedby={hasDescription ? descriptionId : undefined}
      onClick={hasDescription ? onToggle : undefined}
      onKeyDown={handleKeyDown}
    >
      <PhotoPlaceholder name={person.name} photo={person.photo}>
        {hasDescription && (
          <>
            <span className="team-person-hint" aria-hidden="true">
              <Plus />
            </span>

            <div className="team-person-overlay">
              <p id={descriptionId}>{description}</p>
            </div>
          </>
        )}
      </PhotoPlaceholder>

      <div className="team-person-content">
        <h4 className="team-person-name">{person.name}</h4>
        <p className="team-person-role">{person.role}</p>
      </div>
    </article>
  );
}


// LEADERSHIP GROUP


function LeadershipGroupSection({
  group,
  index,
  total,
  openCard,
  onToggle,
}: {
  group: LeadershipGroup;
  index: number;
  total: number;
  openCard: string | null;
  onToggle: (id: string) => void;
}) {
  const Icon = group.icon;
  const headingId = `team-group-${group.size}`;

  const isFacultySplit =
    group.size === "faculty" && group.people.length > 1;

  const convener: Person | null = isFacultySplit ? group.people[0] : null;
  const otherFaculty: Person[] = isFacultySplit ? group.people.slice(1) : [];

  return (
    <section
      className={`team-leadership-group team-group--${group.size}`}
      aria-labelledby={headingId}
    >
      <header className="team-group-heading">
        <span className="team-group-index" aria-hidden="true">
          {pad(index + 1)}
          <i />
          {pad(total)}
        </span>

        <div className="team-group-title">
          <span
            className="team-group-line team-group-line--left"
            aria-hidden="true"
          />

          <span className="team-group-icon" aria-hidden="true">
            <Icon />
          </span>

          <h3 id={headingId}>{group.title}</h3>

          <span
            className="team-group-line team-group-line--right"
            aria-hidden="true"
          />
        </div>

        <p className="team-group-intro">{group.intro}</p>
      </header>

      {isFacultySplit && convener ? (
        <div className="team-faculty-split">
          <div className="team-group-grid">
            <PersonCard
              person={convener}
              size={group.size}
              isLead
              isOpen={openCard === `${group.size}-${convener.name}`}
              onToggle={() =>
                onToggle(`${group.size}-${convener.name}`)
              }
            />
          </div>

          <div className="team-group-grid team-faculty-row-four">
            {otherFaculty.map((person) => {
              const id = `${group.size}-${person.name}`;

              return (
                <PersonCard
                  key={id}
                  person={person}
                  size={group.size}
                  isOpen={openCard === id}
                  onToggle={() => onToggle(id)}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <div className="team-group-grid">
          {group.people.map((person) => {
            const id = `${group.size}-${person.name}`;

            return (
              <PersonCard
                key={id}
                person={person}
                size={group.size}
                isOpen={openCard === id}
                onToggle={() => onToggle(id)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}


// DEPARTMENT MEMBER (Hover + Click like Student Core)


function DepartmentMemberCard({
  departmentName,
  person,
  isOpen,
  onToggle,
}: {
  departmentName: string;
  person: Person;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const descriptionId = useId();
  const hasDescription = Boolean(person.description);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!hasDescription) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  const classes = [
    "team-department-member",
    "team-department-member--lg",
    hasDescription ? "has-description" : "",
    isOpen ? "is-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      data-person-card={hasDescription ? "" : undefined}
      data-department={departmentName}
      tabIndex={hasDescription ? 0 : undefined}
      aria-describedby={hasDescription ? descriptionId : undefined}
      onClick={hasDescription ? onToggle : undefined}
      onKeyDown={handleKeyDown}
    >
      <PhotoPlaceholder
        name={person.name}
        photo={person.photo}
        sizeClassName="team-photo--dept-lg"
      >
        {hasDescription && (
          <>
            <span className="team-person-hint" aria-hidden="true">
              <Plus />
            </span>

            <div className="team-person-overlay">
              <p id={descriptionId}>{person.description}</p>
            </div>
          </>
        )}
      </PhotoPlaceholder>

      <div className="min-w-0">
        <h4 className="team-person-name text-base sm:text-lg">
          {person.name}
        </h4>
        <p className="team-person-role text-xs sm:text-sm">{person.role}</p>
      </div>
    </div>
  );
}


// DEPARTMENT CARD


function DepartmentCard({
  department,
  openCard,
  onToggle,
}: {
  department: Department;
  openCard: string | null;
  onToggle: (id: string) => void;
}) {
  const Icon = department.icon;

  return (
    <article
  className={`team-department-card team-department-card--lg ${
    department.name === "Technical" ? "team-department-card--technical" : ""
  }`}
>
      <div className="team-department-heading mb-5">
        <div className="team-department-icon h-11 w-11">
          <Icon aria-hidden="true" />
        </div>

        <h3 className="text-lg sm:text-xl">{department.name}</h3>
      </div>

      <div className="team-department-people">
        {department.people.map((person) => {
          const id = `dept-${department.name}-${person.role}-${person.name}`;

          return (
            <DepartmentMemberCard
              key={id}
              departmentName={department.name}
              person={person}
              isOpen={openCard === id}
              onToggle={() => onToggle(id)}
            />
          );
        })}
      </div>

      <p className="team-department-description mt-5 text-sm leading-relaxed">
        {department.description}
      </p>
    </article>
  );
}


// COUNCIL PAGE


export default function Council() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Only one person card keeps its description open at a time.
  const [openCard, setOpenCard] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setOpenCard((current) => (current === id ? null : id));
  };

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) return;

    return initAbout(section, canvas);
  }, []);

  // Tap/click outside an open card, or press Escape, to close it.
  useEffect(() => {
    if (!openCard) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;

      if (!target?.closest("[data-person-card]")) {
        setOpenCard(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenCard(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openCard]);

  const peopleCount =
    leadership.reduce((total, group) => total + group.people.length, 0) +
    departments.reduce((total, dept) => total + dept.people.length, 0);

  const headerStats = [
    { value: String(peopleCount), label: "PEOPLE" },
    { value: String(departments.length), label: "DEPARTMENTS" },
    { value: "2026", label: "EDITION" },
  ];

  return (
    <section
      id="council"
      ref={sectionRef}
      className="team-section relative isolate w-full overflow-hidden px-6 py-24 sm:px-10"
    >
      <canvas
        ref={canvasRef}
        className="team-particles pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />

      <div
        className="team-background-overlay pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <header className="team-header mb-20 text-center">
          <p className="team-eyebrow">
            <span />
            THE COUNCIL
            <span />
          </p>

          <h2 className="council-title" aria-label="Minds behind Fiestron">
            <span className="council-title-line" aria-hidden="true">
              MINDS BEHIND
            </span>

            <span
              className="council-title-accent"
              data-text="FIESTRON"
              aria-hidden="true"
            >
              FIESTRON
            </span>
          </h2>

          <div className="council-title-rule" aria-hidden="true">
            <i />
          </div>

          <p className="team-intro council-rise" style={{ "--d": "0.45s" } as React.CSSProperties}>
            Meet the educators and student leaders shaping the vision,
            coordinating the teams, and bringing Fiestron to life.
          </p>

          <ul className="council-stats council-rise" style={{ "--d": "0.6s" } as React.CSSProperties}>
            {headerStats.map((stat) => (
              <li key={stat.label}>
                <span className="council-stat-value">{stat.value}</span>
                <span className="council-stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </header>

        <div className="team-leadership">
          {leadership.map((group, index) => (
            <LeadershipGroupSection
              key={group.title}
              group={group}
              index={index}
              total={leadership.length}
              openCard={openCard}
              onToggle={toggleCard}
            />
          ))}
        </div>

        <div className="team-departments">
          <div className="team-departments-header">
            <p className="team-eyebrow">
              THE PEOPLE BEHIND THE EXECUTION
            </p>

            <h2>DEPARTMENT LEADERSHIP</h2>

            <p>
              Meet the teams responsible for transforming ideas
              into a seamless fest experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {departments.map((department) => (
              <DepartmentCard
                key={department.name}
                department={department}
                openCard={openCard}
                onToggle={toggleCard}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}