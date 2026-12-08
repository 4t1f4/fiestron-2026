import {
  useState,
  useEffect,
  type FormEvent,
  type ChangeEvent,
} from "react";

import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Upload,
  CheckCircle2,
  QrCode,
  Maximize2,
  X,
} from "lucide-react";

type MemberEntry = {
  name: string;
  email: string;
  mobileNumber: string;
  collegeId: File | null;
  govtId: File | null;
};

type MemberKey =
  | "player1"
  | "player2"
  | "player3"
  | "player4"
  | "player5"
  | "player6"
  | "substitutePlayer";

type MemberTextField = "name" | "email" | "mobileNumber";
type MemberFileField = "collegeId" | "govtId";

type RegistrationData = {
  teamName: string;
  captainName: string;
  captainEmail: string;
  captainMobileNumber: string;
  contingentCollegeName: string;
  prncName: string;
  player1: MemberEntry;
  player2: MemberEntry;
  player3: MemberEntry;
  player4: MemberEntry;
  player5: MemberEntry;
  player6: MemberEntry;
  substitutePlayer: MemberEntry;
};

const ENTRY_FEE = "₹200";
const QR_IMAGE_SRC = "/payment.jpeg";

const createEmptyMember = (): MemberEntry => ({
  name: "",
  email: "",
  mobileNumber: "",
  collegeId: null,
  govtId: null,
});

const createInitialData = (): RegistrationData => ({
  teamName: "",
  captainName: "",
  captainEmail: "",
  captainMobileNumber: "",
  contingentCollegeName: "",
  prncName: "",
  player1: createEmptyMember(),
  player2: createEmptyMember(),
  player3: createEmptyMember(),
  player4: createEmptyMember(),
  player5: createEmptyMember(),
  player6: createEmptyMember(),
  substitutePlayer: createEmptyMember(),
});

const MAIN_PLAYERS: { key: MemberKey; label: string }[] = [
  { key: "player1", label: "Player 1" },
  { key: "player2", label: "Player 2" },
  { key: "player3", label: "Player 3" },
  { key: "player4", label: "Player 4" },
  { key: "player5", label: "Player 5" },
  { key: "player6", label: "Player 6" },
];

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

async function serializeMember(member: MemberEntry) {
  return {
    name: member.name.trim(),
    email: member.email.trim(),
    mobileNumber: member.mobileNumber.trim(),
    collegeId: await convertFileToBase64(member.collegeId),
    govtId: await convertFileToBase64(member.govtId),
  };
}

export default function BoxCricketRegistration() {
  const [formData, setFormData] =
    useState<RegistrationData>(createInitialData);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [transactionId, setTransactionId] = useState("");
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!qrModalOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setQrModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [qrModalOpen]);

  function handleMetaChange(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleMemberTextChange(
    memberKey: MemberKey,
    field: MemberTextField,
    value: string
  ) {
    setFormData((prev) => ({
      ...prev,
      [memberKey]: {
        ...prev[memberKey],
        [field]: value,
      },
    }));
  }

  function handleMemberFileChange(
    e: ChangeEvent<HTMLInputElement>,
    memberKey: MemberKey,
    field: MemberFileField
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
      [memberKey]: {
        ...prev[memberKey],
        [field]: file,
      },
    }));
  }

  function handlePaymentProofChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert(
        "Only PDF, JPG, PNG and WEBP files are allowed for the Payment Proof."
      );
      e.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      alert("File size must not exceed 4 MB.");
      e.target.value = "";
      return;
    }

    setPaymentProof(file);
  }

  function renderMemberBlock(
    memberKey: MemberKey,
    heading: string,
    required: boolean
  ) {
    const member = formData[memberKey];

    return (
      <div className="rounded-2xl border border-[#D9B8FF]/15 bg-[#080510]/55 p-5 sm:p-6">
        <h3 className="mb-4 font-['Orbitron',sans-serif] text-sm font-bold tracking-wide text-[#E3CCFF]">
          {heading}
          {!required && (
            <span className="ml-2 font-['Space_Grotesk',sans-serif] text-xs font-normal text-[#8A819B]">
              (Optional)
            </span>
          )}
        </h3>

        <div className="space-y-4">
          <div>
            <label className={labelClass}>
              Full Name
              {required && <span className="ml-1 text-[#AF69FF]">*</span>}
            </label>
            <input
              type="text"
              value={member.name}
              onChange={(e) =>
                handleMemberTextChange(memberKey, "name", e.target.value)
              }
              placeholder="Enter full name"
              className={inputClass}
              required={required}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>
                Email ID
                {required && <span className="ml-1 text-[#AF69FF]">*</span>}
              </label>
              <input
                type="email"
                value={member.email}
                onChange={(e) =>
                  handleMemberTextChange(memberKey, "email", e.target.value)
                }
                placeholder="Enter email ID"
                className={inputClass}
                required={required}
              />
            </div>

            <div>
              <label className={labelClass}>
                Mobile Number
                {required && <span className="ml-1 text-[#AF69FF]">*</span>}
              </label>
              <input
                type="tel"
                value={member.mobileNumber}
                onChange={(e) =>
                  handleMemberTextChange(
                    memberKey,
                    "mobileNumber",
                    e.target.value
                  )
                }
                placeholder="Enter mobile number"
                className={inputClass}
                required={required}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>
                College ID Card
                {required && <span className="ml-1 text-[#AF69FF]">*</span>}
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
                    {member.collegeId?.name || "Choose a file"}
                  </p>
                  <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
                    JPG, PNG or WEBP · Max 4 MB
                  </p>
                </div>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  className="hidden"
                  required={required}
                  onChange={(e) =>
                    handleMemberFileChange(e, memberKey, "collegeId")
                  }
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Any Government ID
                {required && <span className="ml-1 text-[#AF69FF]">*</span>}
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
                    {member.govtId?.name || "Choose a file"}
                  </p>
                  <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
                    PDF, JPG, PNG or WEBP · Max 4 MB
                  </p>
                </div>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  className="hidden"
                  required={required}
                  onChange={(e) =>
                    handleMemberFileChange(e, memberKey, "govtId")
                  }
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const API_URL = import.meta.env.VITE_BOX_CRICKET_REGISTRATION_API_URL;

    if (!API_URL) {
      alert("Registration service is currently unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      const serializedPlayers = await Promise.all(
        MAIN_PLAYERS.map((p) => serializeMember(formData[p.key]))
      );
      const serializedSub = await serializeMember(formData.substitutePlayer);

      const payload = {
        eventName: "Box Cricket",
        participationType: "6 Players + 1 Substitute",
        entryFee: ENTRY_FEE,
        transactionId: transactionId.trim(),
        paymentProof: await convertFileToBase64(paymentProof),
        teamName: formData.teamName.trim(),
        captainName: formData.captainName.trim(),
        captainEmail: formData.captainEmail.trim(),
        captainMobileNumber: formData.captainMobileNumber.trim(),
        contingentCollegeName: formData.contingentCollegeName.trim(),
        prncName: formData.prncName.trim(),
        players: serializedPlayers,
        player1: serializedPlayers[0],
        player2: serializedPlayers[1],
        player3: serializedPlayers[2],
        player4: serializedPlayers[3],
        player5: serializedPlayers[4],
        player6: serializedPlayers[5],
        substitutePlayer: serializedSub,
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
      setFormData(createInitialData());
      setTransactionId("");
      setPaymentProof(null);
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
            Your Box Cricket team registration and payment proof have been
            submitted. Thank you for registering for FIESTRON 2026!
          </p>


          <div className="mt-6 rounded-xl border border-[#AF69FF]/25 bg-[#080510]/65 p-4">
            <p className="text-xs font-medium text-[#E3CCFF]">
              Join the official Box Cricket WhatsApp group for match updates:
            </p>
            <a
              href="https://chat.whatsapp.com/KDE4YmHUFHzF9WO2olIuws?s=sh&p=a&iam=2"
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
            GAMING & SPORTS · 6 PLAYERS + 1 SUBSTITUTE
            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            BOX
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              {" "}CRICKET
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
            Register your team (6 players + 1 substitute) for Box Cricket at
            FIESTRON 2026.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
            6 PLAYERS + 1 SUBSTITUTE · ENTRY FEE: ₹200
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
        >
          {/* TEAM & CAPTAIN INFORMATION */}
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Team & Captain Information
            </h2>

            <p className="mb-6 text-xs text-[#BCB3CB]">
              6 players + 1 optional substitute per team · Entry Fee:{" "}
              <strong>₹200</strong>.
            </p>

            <div className="space-y-5">
              <div>
                <label className={labelClass}>
                  Team Name<span className="ml-1 text-[#AF69FF]">*</span>
                </label>
                <input
                  type="text"
                  name="teamName"
                  value={formData.teamName}
                  onChange={handleMetaChange}
                  placeholder="Enter team name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Captain / Lead Name
                  <span className="ml-1 text-[#AF69FF]">*</span>
                </label>
                <input
                  type="text"
                  name="captainName"
                  value={formData.captainName}
                  onChange={handleMetaChange}
                  placeholder="Enter captain / lead name"
                  className={inputClass}
                  required
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Email ID
                    <span className="ml-1 text-[#AF69FF]">*</span>
                  </label>
                  <input
                    type="email"
                    name="captainEmail"
                    value={formData.captainEmail}
                    onChange={handleMetaChange}
                    placeholder="Enter email ID"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Mobile Number
                    <span className="ml-1 text-[#AF69FF]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="captainMobileNumber"
                    value={formData.captainMobileNumber}
                    onChange={handleMetaChange}
                    placeholder="Enter mobile number"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Contingent College Name (CC)
                  </label>
                  <input
                    type="text"
                    name="contingentCollegeName"
                    value={formData.contingentCollegeName}
                    onChange={handleMetaChange}
                    placeholder="Enter contingent college name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Prnc Name (Optional)</label>
                  <input
                    type="text"
                    name="prncName"
                    value={formData.prncName}
                    onChange={handleMetaChange}
                    placeholder="Enter prnc name"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          {/* EACH PARTICIPANT DETAILS & IDs */}
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Participants Details & IDs (6 Players + 1 Substitute)
            </h2>

            <p className="mb-6 text-xs text-[#BCB3CB]">
              Enter details and upload College ID & Government ID for each of
              the 6 players (and substitute if applicable).
            </p>

            <div className="space-y-5">
              {MAIN_PLAYERS.map((player) =>
                renderMemberBlock(player.key, player.label, true)
              )}

              {renderMemberBlock(
                "substitutePlayer",
                "Substitute Player",
                false
              )}
            </div>
          </section>

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          {/* PAYMENT */}
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Entry Fee Payment (₹200)
            </h2>

            <p className="mb-6 text-sm leading-7 text-[#BCB3CB]">
              Tap the QR code to view it large and scan to pay the{" "}
              <strong>₹200</strong> team entry fee, then upload your payment
              screenshot/receipt.
            </p>

            <div className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#AF69FF]/30 bg-[#080510]/80 p-4 text-center">
                <button
                  type="button"
                  onClick={() => setQrModalOpen(true)}
                  aria-label="Enlarge payment QR code to scan"
                  className="group relative flex h-44 w-44 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-[#D9B8FF]/20 bg-white p-2 transition hover:border-[#AF69FF] hover:shadow-[0_0_24px_rgba(175,105,255,0.3)]"
                >
                  <img
                    src={QR_IMAGE_SRC}
                    alt="Box Cricket ₹200 Payment QR Code"
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 -z-10 flex flex-col items-center justify-center text-xs text-gray-500">
                    <QrCode size={32} className="mb-1 text-[#7A2FD6]" />
                    <span>QR Code</span>
                  </div>

                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-[#080510]/85 px-2 py-1 font-['IBM_Plex_Mono',monospace] text-[10px] font-semibold text-[#E3CCFF] opacity-90 transition group-hover:opacity-100">
                    <Maximize2 size={11} />
                    ZOOM
                  </span>
                </button>

                <span className="mt-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-wider text-[#D9B8FF]">
                  TAP QR TO SCAN · ₹200
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>
                    UPI Transaction ID / Reference No. (Optional)
                  </label>

                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter 12-digit UPI UTR / transaction ID"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Payment Proof Screenshot / Receipt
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
                        {paymentProof?.name || "Upload payment proof"}
                      </p>

                      <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
                        PDF, JPG, PNG or WEBP · Max 4 MB
                      </p>
                    </div>

                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp"
                      className="hidden"
                      required
                      onChange={handlePaymentProofChange}
                    />
                  </label>
                </div>
              </div>
            </div>
          </section>

          <div className="border-t border-[#D9B8FF]/15" />

          <div className="p-6 text-center sm:p-9">
            <p className="mb-5 text-xs text-white/40">
              Entry Fee: ₹200 · 6 players + 1 optional substitute. Please review
              all participant details, IDs, and payment proof before submitting.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-3 rounded-[10px] border border-[#D9B8FF]/32 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-8 py-4 font-['Orbitron',sans-serif] text-[0.85rem] font-bold tracking-[0.06em] text-white shadow-[0_8px_30px_rgba(145,71,255,0.2)] transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_28px_rgba(145,71,255,0.38)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {submitting ? "SUBMITTING..." : "SUBMIT REGISTRATION"}
              <ArrowRight size={17} />
            </button>

            {submitting && (
              <p className="mt-4 animate-pulse font-['IBM_Plex_Mono',monospace] text-xs font-medium text-[#D9B8FF]">
                Please wait a moment — uploading multiple ID files and team
                details takes a little time, your registration will go through.
                Please do not close or refresh this page.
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

      {qrModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Payment QR Code"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border border-[#D9B8FF]/30 bg-gradient-to-br from-[#2A1350]/95 to-[#0F0818]/95 p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              aria-label="Close QR code preview"
              className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#AF69FF]/30 bg-[#080510]/80 text-[#E3CCFF] transition hover:border-[#AF69FF] hover:text-white"
            >
              <X size={18} />
            </button>

            <p className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-[0.22em] text-[#C9A6FF]">
              BOX CRICKET
            </p>
            <h3 className="mt-1 font-['Orbitron',sans-serif] text-lg font-bold text-white">
              SCAN TO PAY ₹200
            </h3>

            <div className="mx-auto mt-5 flex aspect-square w-full max-w-[270px] items-center justify-center overflow-hidden rounded-xl border border-[#D9B8FF]/25 bg-white p-3">
              <img
                src={QR_IMAGE_SRC}
                alt="Box Cricket ₹200 Payment QR Code Large View"
                className="h-full w-full object-contain"
              />
            </div>

            <p className="mt-4 text-xs text-[#BCB3CB]">
              Take a screenshot of your payment confirmation and upload it
              under <strong>Payment Proof</strong>.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}