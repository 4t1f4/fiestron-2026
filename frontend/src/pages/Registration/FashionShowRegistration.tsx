import {
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Upload,
  CheckCircle2,
  Plus,
  Trash2,
  Users,
} from "lucide-react";

type MemberData = {
  name: string;
  email: string;
  contingentCollegeName: string;
  prncName: string;
  mobileNumber: string;
  collegeId: File | null;
  govtId: File | null;
};

type FileField = "collegeId" | "govtId";

const MIN_TEAM_SIZE = 3;
const MAX_TEAM_SIZE = 6;

function createEmptyMember(): MemberData {
  return {
    name: "",
    email: "",
    contingentCollegeName: "",
    prncName: "",
    mobileNumber: "",
    collegeId: null,
    govtId: null,
  };
}

function createInitialMembers(): MemberData[] {
  return Array.from({ length: MIN_TEAM_SIZE }, () => createEmptyMember());
}

const inputClass =
  "w-full rounded-xl border border-[#AF69FF]/25 bg-[#080510]/70 px-4 py-3 font-['Space_Grotesk',sans-serif] text-sm text-white outline-none transition-all placeholder:text-[#8A819B] focus:border-[#AF69FF] focus:ring-2 focus:ring-[#AF69FF]/15";

const labelClass =
  "mb-2 block font-['Space_Grotesk',sans-serif] text-sm font-medium text-[#E3CCFF]";

function convertFileToBase64(file: File | null) {
  return new Promise<{
    fileName: string;
    mimeType: string;
    base64: string;
  } | null>((resolve, reject) => {
    if (!file) {
      resolve(null);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result as string;

      resolve({
        fileName: file.name,
        mimeType: file.type,
        base64: result.split(",")[1],
      });
    };

    reader.onerror = () =>
      reject(new Error("Could not read uploaded file."));

    reader.readAsDataURL(file);
  });
}

export default function FashionShowRegistration() {
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState<MemberData[]>(createInitialMembers);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function setTeamSize(nextSize: number) {
    const clamped = Math.min(MAX_TEAM_SIZE, Math.max(MIN_TEAM_SIZE, nextSize));

    setMembers((prev) => {
      if (clamped === prev.length) return prev;
      if (clamped > prev.length) {
        const extra = Array.from(
          { length: clamped - prev.length },
          () => createEmptyMember()
        );
        return [...prev, ...extra];
      }
      return prev.slice(0, clamped);
    });
  }

  function handleMemberCountChange(e: ChangeEvent<HTMLInputElement>) {
    const rawValue = e.target.value;
    if (rawValue === "") return;

    const parsed = parseInt(rawValue, 10);
    if (Number.isNaN(parsed)) return;

    if (parsed < MIN_TEAM_SIZE) {
      alert(
        `Era Unleashed requires at least ${MIN_TEAM_SIZE} participants per team.`
      );
      setTeamSize(MIN_TEAM_SIZE);
      return;
    }

    if (parsed > MAX_TEAM_SIZE) {
      alert(
        `Era Unleashed allows a maximum of ${MAX_TEAM_SIZE} participants per team.`
      );
      setTeamSize(MAX_TEAM_SIZE);
      return;
    }

    setTeamSize(parsed);
  }

  function handleAddMember() {
    if (members.length >= MAX_TEAM_SIZE) {
      alert(
        `Maximum ${MAX_TEAM_SIZE} participants are allowed per team in Era Unleashed.`
      );
      return;
    }
    setMembers((prev) => [...prev, createEmptyMember()]);
  }

  function handleRemoveMember(index: number) {
    if (members.length <= MIN_TEAM_SIZE) {
      alert(
        `Minimum ${MIN_TEAM_SIZE} participants are required per team in Era Unleashed.`
      );
      return;
    }
    setMembers((prev) => prev.filter((_, i) => i !== index));
  }

  function handleMemberChange(
    index: number,
    e: ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setMembers((prev) =>
      prev.map((member, i) =>
        i === index ? { ...member, [name]: value } : member
      )
    );
  }

  function handleFileChange(
    index: number,
    e: ChangeEvent<HTMLInputElement>,
    field: FileField
  ) {
    const file = e.target.files?.[0] ?? null;

    if (!file) return;

    const allowedTypes =
      field === "collegeId"
        ? ["image/jpeg", "image/png", "image/webp"]
        : [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/webp",
          ];

    if (!allowedTypes.includes(file.type)) {
      alert(
        field === "collegeId"
          ? "Only JPG, PNG and WEBP images are allowed for the College ID Card."
          : "Only PDF, JPG, PNG and WEBP files are allowed for the Government ID."
      );

      e.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      alert("File size must not exceed 4 MB.");
      e.target.value = "";
      return;
    }

    setMembers((prev) =>
      prev.map((member, i) =>
        i === index ? { ...member, [field]: file } : member
      )
    );
  }

  function renderFileUpload(
    index: number,
    label: string,
    field: FileField,
    accept: string,
    helperText: string
  ) {
    const selectedFile = members[index][field];

    return (
      <div>
        <label className={labelClass}>
          {label}
          <span className="ml-1 text-[#AF69FF]">*</span>
        </label>

        <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#AF69FF]/30 bg-[#080510]/60 p-4 transition-all hover:border-[#AF69FF] hover:bg-[#AF69FF]/5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/20 bg-[#AF69FF]/10">
            <Upload
              size={18}
              className="text-[#D9B8FF] transition group-hover:text-white"
            />
          </div>

          <div className="min-w-0">
            <p className="truncate font-['Space_Grotesk',sans-serif] text-sm text-white">
              {selectedFile?.name || "Choose a file"}
            </p>

            <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
              {helperText} · Max 4 MB
            </p>
          </div>

          <input
            type="file"
            accept={accept}
            className="hidden"
            required
            onChange={(e) => handleFileChange(index, e, field)}
          />
        </label>
      </div>
    );
  }

  function renderMemberTextField({
    index,
    label,
    name,
    type = "text",
    placeholder,
    required = true,
  }: {
    index: number;
    label: string;
    name: keyof Omit<MemberData, "collegeId" | "govtId">;
    type?: string;
    placeholder?: string;
    required?: boolean;
  }) {
    return (
      <div>
        <label className={labelClass}>
          {label}
          {required && (
            <span className="ml-1 text-[#AF69FF]">*</span>
          )}
        </label>

        <input
          type={type}
          name={name}
          value={members[index][name]}
          onChange={(e) => handleMemberChange(index, e)}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          className={inputClass}
          required={required}
        />
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (members.length < MIN_TEAM_SIZE || members.length > MAX_TEAM_SIZE) {
      alert(
        `Era Unleashed requires ${MIN_TEAM_SIZE} to ${MAX_TEAM_SIZE} participants per team.`
      );
      return;
    }

    const API_URL =
      import.meta.env.VITE_FASHION_SHOW_REGISTRATION_API_URL;

    if (!API_URL) {
      alert("Registration service is currently unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      const serializedMembers = await Promise.all(
        members.map(async (member) => ({
          name: member.name.trim(),
          email: member.email.trim(),
          contingentCollegeName: member.contingentCollegeName.trim(),
          prncName: member.prncName.trim(),
          mobileNumber: member.mobileNumber.trim(),
          collegeId: await convertFileToBase64(member.collegeId),
          govtId: await convertFileToBase64(member.govtId),
        }))
      );

      const payload = {
        eventName: "Era Unleashed",
        participationMode: "Team",
        participationType: `Team (${members.length} Members · 3–6 per team)`,
        entryFee: "FREE",
        teamName: teamName.trim(),
        teamSize: members.length,
        members: serializedMembers,
      };

      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      setSubmitted(true);
      setTeamName("");
      setMembers(createInitialMembers());
    } catch (error) {
      console.error("Registration error:", error);
      alert("Unable to submit your registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080510] px-6 font-['Space_Grotesk',sans-serif] text-white">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9147FF]/15 blur-[130px]" />

        <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#D9B8FF]/20 bg-gradient-to-br from-[#2A1350]/80 to-[#0F0818]/90 p-8 text-center shadow-2xl backdrop-blur-2xl sm:p-12">
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10">
            <CheckCircle2
              size={38}
              className="text-[#D9B8FF]"
            />
          </div>

          <p className="mb-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-[0.28em] text-[#C9A6FF]">
            FIESTRON 2026
          </p>

          <h1 className="font-['Orbitron',sans-serif] text-2xl font-bold sm:text-3xl">
            Form Submitted!
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#BCB3CB]">
            Your Era Unleashed team registration has been submitted.
            Thank you for registering for FIESTRON 2026!
          </p>

          <div className="mt-6 rounded-xl border border-[#AF69FF]/25 bg-[#080510]/65 p-4">
            <p className="text-xs font-medium text-[#E3CCFF]">
              Join the official Era Unleashed WhatsApp group for updates:
            </p>
            <a
              href="https://chat.whatsapp.com/ELDux0SAObo77zSNoEQJ93?s=sw&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/15 px-5 py-2.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-[#6BFF9C] transition hover:bg-[#25D366]/25"
            >
              JOIN WHATSAPP GROUP
              <ArrowRight size={15} />
            </a>
          </div>

          <Link
            to="/home"
            className="mt-9 inline-flex items-center gap-2 rounded-xl border border-[#D9B8FF]/30 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-7 py-3 font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-white transition hover:brightness-110 hover:shadow-[0_0_25px_rgba(175,105,255,0.25)]"
          >
            BACK TO HOME
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080510] px-4 pb-24 pt-24 font-['Space_Grotesk',sans-serif] text-white sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-[#9147FF]/10 blur-[150px]" />

      <Link
        to="/home"
        className="group absolute left-6 top-8 z-20 inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-[#CDBBE8] no-underline transition-all duration-200 hover:-translate-x-[3px] hover:text-white sm:left-12"
      >
        <ArrowLeft size={16} />
        <span>Back to Home</span>
      </Link>

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mx-auto mb-11 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 font-['IBM_Plex_Mono',monospace] text-[0.7rem] font-semibold tracking-[0.28em] text-[#C9A6FF]">
            <span className="h-px w-[26px] bg-gradient-to-r from-transparent to-[#AF69FF]" />

            NON-TECHNICAL EVENT · TEAM

            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            ERA
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              {" "}UNLEASHED
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
            Register your team for Era Unleashed at FIESTRON 2026.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
            3–6 PARTICIPANTS PER TEAM · NO ENTRY FEE
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
        >
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Team Details
            </h2>

            <p className="mb-6 text-xs text-[#BCB3CB]">
              3–6 participants per team · No entry fee required. Select between 3
              and 6 members or use <strong>+ Add</strong> below.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Team Name
                  <span className="ml-1 text-[#AF69FF]">*</span>
                </label>

                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Number of Team Members (3–6)
                  <span className="ml-1 text-[#AF69FF]">*</span>
                </label>

                <div className="flex items-center gap-2.5">
                  <input
                    type="number"
                    min={MIN_TEAM_SIZE}
                    max={MAX_TEAM_SIZE}
                    value={members.length}
                    onChange={handleMemberCountChange}
                    className={inputClass}
                    required
                  />

                  <button
                    type="button"
                    onClick={handleAddMember}
                    disabled={members.length >= MAX_TEAM_SIZE}
                    title="Add another team member (max 6)"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#AF69FF]/40 bg-[#AF69FF]/15 px-4 py-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold text-[#E3CCFF] transition hover:border-[#AF69FF] hover:bg-[#AF69FF]/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={16} />
                    <span>ADD</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {members.map((_, index) => (
            <div key={index}>
              <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

              <section className="p-6 sm:p-9">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#AF69FF]/30 bg-[#AF69FF]/15 text-[#D9B8FF]">
                      <Users size={15} />
                    </span>

                    <div>
                      <h2 className="font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
                        Participant {index + 1} Information
                      </h2>
                      <p className="text-xs text-[#BCB3CB]">
                        {index === 0
                          ? "Team Lead / Member 1 · All uploaded documents are mandatory."
                          : `Team Member ${index + 1} · All uploaded documents are mandatory.`}
                      </p>
                    </div>
                  </div>

                  {members.length > MIN_TEAM_SIZE && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(index)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-1.5 font-['IBM_Plex_Mono',monospace] text-xs text-red-300 transition hover:border-red-400/50 hover:bg-red-500/20"
                    >
                      <Trash2 size={14} />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <div className="space-y-5">
                  {renderMemberTextField({
                    index,
                    label: "Name",
                    name: "name",
                  })}

                  {renderMemberTextField({
                    index,
                    label: "Email ID",
                    name: "email",
                    type: "email",
                    placeholder: "Enter email ID",
                  })}

                  {renderMemberTextField({
                    index,
                    label: "Contingent College Name (CC)",
                    name: "contingentCollegeName",
                    placeholder: "Enter contingent college name",
                    required: false,
                  })}

                  {renderMemberTextField({
                    index,
                    label: "Prnc Name (Optional)",
                    name: "prncName",
                    placeholder: "Enter prnc name",
                    required: false,
                  })}

                  {renderMemberTextField({
                    index,
                    label: "Mobile Number",
                    name: "mobileNumber",
                    type: "tel",
                    placeholder: "Enter mobile number",
                  })}
                </div>

                <div className="mt-7">
                  <h3 className="mb-4 font-['Orbitron',sans-serif] text-xs font-semibold tracking-wider text-[#D9B8FF]">
                    PARTICIPANT {index + 1} DOCUMENT UPLOADS
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {renderFileUpload(
                      index,
                      "College ID Card",
                      "collegeId",
                      ".jpg,.jpeg,.png,.webp",
                      "JPG, PNG or WEBP"
                    )}

                    {renderFileUpload(
                      index,
                      "Any Government ID",
                      "govtId",
                      ".pdf,.jpg,.jpeg,.png,.webp",
                      "PDF, JPG, PNG or WEBP"
                    )}
                  </div>
                </div>
              </section>
            </div>
          ))}

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          <div className="px-6 pt-6 sm:px-9">
            <button
              type="button"
              onClick={handleAddMember}
              disabled={members.length >= MAX_TEAM_SIZE}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#AF69FF]/45 bg-[#AF69FF]/10 py-3.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-[#E3CCFF] transition hover:border-[#AF69FF] hover:bg-[#AF69FF]/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={17} />
              <span>
                ADD ANOTHER PARTICIPANT ({members.length} / {MAX_TEAM_SIZE})
              </span>
            </button>
          </div>

          <div className="mt-6 border-t border-[#D9B8FF]/15" />

          <div className="p-6 text-center sm:p-9">
            <p className="mb-5 text-xs text-white/40">
              No entry fee · {members.length} participants in team (3–6 allowed).
              Please review all details before submitting.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-3 rounded-[10px] border border-[#D9B8FF]/32 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-8 py-4 font-['Orbitron',sans-serif] text-[0.85rem] font-bold tracking-[0.06em] text-white shadow-[0_8px_30px_rgba(145,71,255,0.2)] transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_28px_rgba(145,71,255,0.38)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {submitting
                ? "SUBMITTING..."
                : "SUBMIT REGISTRATION"}

              <ArrowRight size={17} />
            </button>

            {submitting && (
              <p className="mt-4 animate-pulse font-['IBM_Plex_Mono',monospace] text-xs font-medium text-[#D9B8FF]">
                Please wait a moment — uploading IDs and details for{" "}
                {members.length} team members takes a little time, your
                registration will go through. Please do not close or refresh
                this page.
              </p>
            )}

            <p className="mt-4 text-xs text-white/35">
              <span className="text-[#AF69FF]">*</span> Required fields
            </p>
          </div>
        </form>

        <p className="mt-7 text-center font-['IBM_Plex_Mono',monospace] text-[0.65rem] font-semibold tracking-[0.18em] text-[#766A86]">
          FIESTRON 2026
          <span className="px-1.5 text-[#AF69FF]">•</span>
          K.C. COLLEGE, MUMBAI
        </p>
      </div>
    </main>
  );
}