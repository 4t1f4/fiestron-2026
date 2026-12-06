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
} from "lucide-react";

type RegistrationMode = "solo" | "crew";

type CrewMember = {
  name: string;
  email: string;
  college: string;
};

type RegistrationData = {
  mode: RegistrationMode;
  crewName: string;
  crewSize: number;
  name: string;
  email: string;
  contingentCollegeName: string;
  prncName: string;
  mobileNumber: string;
  trackInfo: string;
  extraMembers: CrewMember[];
  collegeId: File | null;
  govtId: File | null;
};

type FileField = "collegeId" | "govtId";

const createEmptyMember = (): CrewMember => ({
  name: "",
  email: "",
  college: "",
});

const initialData: RegistrationData = {
  mode: "solo",
  crewName: "",
  crewSize: 2,
  name: "",
  email: "",
  contingentCollegeName: "",
  prncName: "",
  mobileNumber: "",
  trackInfo: "",
  extraMembers: [createEmptyMember()],
  collegeId: null,
  govtId: null,
};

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

export default function LoopTheBeatRegistration() {
  const [formData, setFormData] =
    useState<RegistrationData>(initialData);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [passId, setPassId] = useState<string | null>(null);

  function handleChange(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    if (name === "mobileNumber") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({
        ...prev,
        mobileNumber: digitsOnly,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleModeChange(mode: RegistrationMode) {
    setFormData((prev) => ({
      ...prev,
      mode,
    }));
  }

  function handleCrewSizeChange(nextSize: number) {
    const neededExtras = Math.max(0, nextSize - 1);

    setFormData((prev) => {
      const current = prev.extraMembers;
      const updated =
        current.length === neededExtras
          ? current
          : current.length < neededExtras
            ? [
                ...current,
                ...Array.from(
                  { length: neededExtras - current.length },
                  createEmptyMember
                ),
              ]
            : current.slice(0, neededExtras);

      return {
        ...prev,
        crewSize: nextSize,
        extraMembers: updated,
      };
    });
  }

  function handleMemberChange(
    index: number,
    field: keyof CrewMember,
    value: string
  ) {
    setFormData((prev) => ({
      ...prev,
      extraMembers: prev.extraMembers.map((member, idx) =>
        idx === index ? { ...member, [field]: value } : member
      ),
    }));
  }

  function handleFileChange(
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

    setFormData((prev) => ({
      ...prev,
      [field]: file,
    }));
  }

  function renderFileUpload(
    label: string,
    field: FileField,
    accept: string,
    helperText: string
  ) {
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
              {formData[field]?.name || "Choose a file"}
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
            onChange={(e) => handleFileChange(e, field)}
          />
        </label>
      </div>
    );
  }

  function renderTextField({
    label,
    name,
    type = "text",
    placeholder,
    required = true,
  }: {
    label: string;
    name:
      | "name"
      | "email"
      | "contingentCollegeName"
      | "prncName"
      | "crewName"
      | "trackInfo";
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
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          className={inputClass}
          required={required}
        />
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      alert(
        "Please enter a valid 10-digit Indian contact number starting with 6–9."
      );
      return;
    }

    if (formData.mode === "crew") {
      for (let i = 0; i < formData.extraMembers.length; i++) {
        if (!formData.extraMembers[i].name.trim()) {
          alert(`Please enter Member ${i + 2}'s name.`);
          return;
        }
      }
    }

    const API_URL =
      import.meta.env.VITE_LOOP_THE_BEAT_REGISTRATION_API_URL;

    if (!API_URL) {
      alert("Registration service is currently unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      const generatedPassId = `FST26-LTB-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

      const payload = {
        eventName: "Loop the Beat",
        passId: generatedPassId,
        mode: formData.mode,
        crewName:
          formData.mode === "crew" ? formData.crewName.trim() : "",
        crewSize: formData.mode === "crew" ? formData.crewSize : 1,
        fullName: formData.name.trim(),
        phone: formData.mobileNumber,
        email: formData.email.trim(),
        college: formData.contingentCollegeName.trim(),
        prncName: formData.prncName.trim(),
        trackInfo: formData.trackInfo.trim(),
        extraMembers:
          formData.mode === "crew" ? formData.extraMembers : [],
        collegeId: await convertFileToBase64(formData.collegeId),
        govtId: await convertFileToBase64(formData.govtId),
      };

      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      setPassId(generatedPassId);
      setSubmitted(true);
      setFormData(initialData);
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
            <CheckCircle2 size={38} className="text-[#D9B8FF]" />
          </div>

          <p className="mb-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-[0.28em] text-[#C9A6FF]">
            FIESTRON 2026
          </p>

          <h1 className="font-['Orbitron',sans-serif] text-2xl font-bold sm:text-3xl">
            Form Submitted!
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#BCB3CB]">
            Your Loop the Beat registration has been submitted. Thank
            you for registering for FIESTRON 2026!
          </p>

          {passId && (
            <div className="mx-auto mt-5 inline-block rounded-xl border border-[#AF69FF]/35 bg-[#080510]/80 px-5 py-2.5">
              <span className="block font-['IBM_Plex_Mono',monospace] text-[10px] tracking-[0.2em] text-[#9E97B0]">
                PASS ID
              </span>
              <span className="font-['Orbitron',sans-serif] text-sm font-bold tracking-wider text-[#D9B8FF]">
                {passId}
              </span>
            </div>
          )}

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

            NON-TECHNICAL EVENT · SOLO OR 2–6 MEMBERS

            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            LOOP THE
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              {" "}BEAT
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
            Register as a solo dancer or with a crew of 2–6 members
            for Loop the Beat at FIESTRON 2026.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
            SOLO OR 2–6 MEMBERS · NO ENTRY FEE
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
        >
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Participation &amp; Contact Information
            </h2>

            <p className="mb-6 text-xs text-[#BCB3CB]">
              Solo or 2–6 members · No entry fee required.
            </p>

            {/* Solo / Crew Switcher */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleModeChange("solo")}
                className={`rounded-xl border px-4 py-3 text-left transition-all ${
                  formData.mode === "solo"
                    ? "border-[#AF69FF] bg-[#AF69FF]/15 shadow-[0_0_20px_rgba(175,105,255,0.2)]"
                    : "border-[#AF69FF]/25 bg-[#080510]/60 hover:border-[#AF69FF]/50"
                }`}
              >
                <span className="block font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-white">
                  SOLO
                </span>
                <span className="mt-1 block text-xs text-[#BCB3CB]">
                  1 participant · Free entry
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange("crew")}
                className={`rounded-xl border px-4 py-3 text-left transition-all ${
                  formData.mode === "crew"
                    ? "border-[#AF69FF] bg-[#AF69FF]/15 shadow-[0_0_20px_rgba(175,105,255,0.2)]"
                    : "border-[#AF69FF]/25 bg-[#080510]/60 hover:border-[#AF69FF]/50"
                }`}
              >
                <span className="block font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-white">
                  CREW (2–6 MEMBERS)
                </span>
                <span className="mt-1 block text-xs text-[#BCB3CB]">
                  2 to 6 dancers · Free entry
                </span>
              </button>
            </div>

            {formData.mode === "crew" && (
              <div className="mb-6 grid grid-cols-1 gap-5 rounded-xl border border-[#AF69FF]/20 bg-[#080510]/45 p-4 sm:grid-cols-2">
                {renderTextField({
                  label: "Crew Name",
                  name: "crewName",
                  placeholder: "Enter crew name",
                  required: true,
                })}

                <div>
                  <label className={labelClass}>
                    Crew Size (2–6)
                    <span className="ml-1 text-[#AF69FF]">*</span>
                  </label>
                  <select
                    name="crewSize"
                    value={formData.crewSize}
                    onChange={(e) =>
                      handleCrewSizeChange(Number(e.target.value))
                    }
                    className={inputClass}
                  >
                    {[2, 3, 4, 5, 6].map((size) => (
                      <option key={size} value={size}>
                        {size} Members
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="space-y-5">
              {renderTextField({
                label:
                  formData.mode === "solo"
                    ? "Name"
                    : "Crew Lead Name",
                name: "name",
              })}

              {renderTextField({
                label: "Email ID",
                name: "email",
                type: "email",
                placeholder: "Enter email ID",
              })}

              <div>
                <label className={labelClass}>
                  Contact Number
                  <span className="ml-1 text-[#AF69FF]">*</span>
                </label>

                <div className="flex overflow-hidden rounded-xl border border-[#AF69FF]/25 bg-[#080510]/70 transition-all focus-within:border-[#AF69FF] focus-within:ring-2 focus-within:ring-[#AF69FF]/15">
                  <span className="inline-flex items-center border-r border-[#AF69FF]/20 bg-[#180D2B]/80 px-3.5 font-['IBM_Plex_Mono',monospace] text-sm text-[#D9B8FF]">
                    +91
                  </span>
                  <input
                    type="tel"
                    name="mobileNumber"
                    inputMode="numeric"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="9876543210"
                    className="w-full bg-transparent px-4 py-3 font-['IBM_Plex_Mono',monospace] text-sm text-white outline-none placeholder:font-['Space_Grotesk',sans-serif] placeholder:text-[#8A819B]"
                    required
                  />
                </div>
              </div>

              {renderTextField({
                label: "Contingent College Name (CC)",
                name: "contingentCollegeName",
                placeholder: "Enter contingent college name",
                required: false,
              })}

              {renderTextField({
                label: "Prnc Name (Optional)",
                name: "prncName",
                placeholder: "Enter prnc name",
                required: false,
              })}

              {renderTextField({
                label: "Dance Style / Track Note (Optional)",
                name: "trackInfo",
                placeholder: "e.g., Hip-Hop, Freestyle, Crew Mix",
                required: false,
              })}
            </div>

            {formData.mode === "crew" && (
              <div className="mt-7 space-y-4 border-t border-[#D9B8FF]/15 pt-6">
                <h3 className="font-['Orbitron',sans-serif] text-sm font-bold text-white">
                  Additional Crew Members ({formData.extraMembers.length})
                </h3>

                {formData.extraMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-4 rounded-xl border border-[#AF69FF]/20 bg-[#080510]/50 p-4 sm:grid-cols-3"
                  >
                    <div>
                      <label className={labelClass}>
                        Member {idx + 2} Name
                        <span className="ml-1 text-[#AF69FF]">*</span>
                      </label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) =>
                          handleMemberChange(idx, "name", e.target.value)
                        }
                        placeholder="Enter member name"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Member {idx + 2} Email
                      </label>
                      <input
                        type="email"
                        value={member.email}
                        onChange={(e) =>
                          handleMemberChange(idx, "email", e.target.value)
                        }
                        placeholder="Optional"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Member {idx + 2} College
                      </label>
                      <input
                        type="text"
                        value={member.college}
                        onChange={(e) =>
                          handleMemberChange(idx, "college", e.target.value)
                        }
                        placeholder="Optional"
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          <section className="p-6 sm:p-9">
            <h2 className="mb-2 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Document Uploads
            </h2>

            <p className="mb-6 text-sm leading-7 text-[#BCB3CB]">
              Upload your College ID Card and any valid Government ID. Both
              documents are mandatory.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              {renderFileUpload(
                "College ID Card",
                "collegeId",
                ".jpg,.jpeg,.png,.webp",
                "JPG, PNG or WEBP"
              )}

              {renderFileUpload(
                "Any Government ID",
                "govtId",
                ".pdf,.jpg,.jpeg,.png,.webp",
                "PDF, JPG, PNG or WEBP"
              )}
            </div>
          </section>

          <div className="border-t border-[#D9B8FF]/15" />

          <div className="p-6 text-center sm:p-9">
            <p className="mb-5 text-xs text-white/40">
              Free entry · Solo or 2–6 members. Please review your details
              before submitting.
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