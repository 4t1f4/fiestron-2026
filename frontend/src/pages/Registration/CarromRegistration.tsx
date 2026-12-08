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

type PlayerData = {
  name: string;
  email: string;
  mobileNumber: string;
  collegeId: File | null;
  govtId: File | null;
};

type DuoRegistrationData = {
  contingentCollegeName: string;
  prncName: string;
  player1: PlayerData;
  player2: PlayerData;
};

type PlayerKey = "player1" | "player2";
type PlayerFileField = "collegeId" | "govtId";

const ENTRY_FEE = "₹50";
const QR_IMAGE_SRC = "/payment.jpeg";

const createEmptyPlayer = (): PlayerData => ({
  name: "",
  email: "",
  mobileNumber: "",
  collegeId: null,
  govtId: null,
});

const createInitialData = (): DuoRegistrationData => ({
  contingentCollegeName: "",
  prncName: "",
  player1: createEmptyPlayer(),
  player2: createEmptyPlayer(),
});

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

export default function CarromRegistration() {
  const [formData, setFormData] = useState<DuoRegistrationData>(
    createInitialData
  );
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

  function handleTeamMetaChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handlePlayerChange(
    playerKey: PlayerKey,
    field: "name" | "email" | "mobileNumber",
    value: string
  ) {
    setFormData((prev) => ({
      ...prev,
      [playerKey]: {
        ...prev[playerKey],
        [field]: value,
      },
    }));
  }

  function handlePlayerFileChange(
    e: ChangeEvent<HTMLInputElement>,
    playerKey: PlayerKey,
    field: PlayerFileField
  ) {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    const allowedTypes =
      field === "collegeId"
        ? ["image/jpeg", "image/png", "image/webp"]
        : ["application/pdf", "image/jpeg", "image/png", "image/webp"];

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
      [playerKey]: {
        ...prev[playerKey],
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

  function renderPlayerSection(playerKey: PlayerKey, title: string, subtitle: string) {
    const player = formData[playerKey];

    return (
      <section className="p-6 sm:p-9">
        <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
          {title}
        </h2>
        <p className="mb-6 text-xs text-[#BCB3CB]">{subtitle}</p>

        <div className="space-y-5">
          <div>
            <label className={labelClass}>
              Full Name
              <span className="ml-1 text-[#AF69FF]">*</span>
            </label>
            <input
              type="text"
              value={player.name}
              onChange={(e) =>
                handlePlayerChange(playerKey, "name", e.target.value)
              }
              placeholder="Enter full name"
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
                value={player.email}
                onChange={(e) =>
                  handlePlayerChange(playerKey, "email", e.target.value)
                }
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
                value={player.mobileNumber}
                onChange={(e) =>
                  handlePlayerChange(playerKey, "mobileNumber", e.target.value)
                }
                placeholder="Enter mobile number"
                className={inputClass}
                required
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>
                College ID Card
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
                    {player.collegeId?.name || "Choose a file"}
                  </p>
                  <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
                    JPG, PNG or WEBP · Max 4 MB
                  </p>
                </div>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  className="hidden"
                  required
                  onChange={(e) =>
                    handlePlayerFileChange(e, playerKey, "collegeId")
                  }
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Any Government ID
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
                    {player.govtId?.name || "Choose a file"}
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
                  onChange={(e) =>
                    handlePlayerFileChange(e, playerKey, "govtId")
                  }
                />
              </label>
            </div>
          </div>
        </div>
      </section>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const API_URL = import.meta.env.VITE_CARROM_REGISTRATION_API_URL;

    if (!API_URL) {
      alert("Registration service is currently unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        eventName: "Carrom",
        participationType: "Duo (2 Participants)",
        entryFee: ENTRY_FEE,
        contingentCollegeName: formData.contingentCollegeName,
        prncName: formData.prncName,
        transactionId: transactionId.trim(),
        paymentProof: await convertFileToBase64(paymentProof),
        player1: {
          name: formData.player1.name,
          email: formData.player1.email,
          mobileNumber: formData.player1.mobileNumber,
          collegeId: await convertFileToBase64(formData.player1.collegeId),
          govtId: await convertFileToBase64(formData.player1.govtId),
        },
        player2: {
          name: formData.player2.name,
          email: formData.player2.email,
          mobileNumber: formData.player2.mobileNumber,
          collegeId: await convertFileToBase64(formData.player2.collegeId),
          govtId: await convertFileToBase64(formData.player2.govtId),
        },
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

  // SUCCESS SCREEN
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
            Your Carrom duo registration and payment proof have been submitted.
            Thank you for registering for FIESTRON 2026!
          </p>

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
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-[#9147FF]/10 blur-[150px]" />

      {/* BACK LINK */}
      <Link
        to="/home"
        className="group absolute left-6 top-8 z-20 inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-[#CDBBE8] no-underline transition-all duration-200 hover:-translate-x-[3px] hover:text-white sm:left-12"
      >
        <ArrowLeft size={16} />
        <span>Back to Home</span>
      </Link>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* HEADER */}
        <div className="mx-auto mb-11 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 font-['IBM_Plex_Mono',monospace] text-[0.7rem] font-semibold tracking-[0.28em] text-[#C9A6FF]">
            <span className="h-px w-[26px] bg-gradient-to-r from-transparent to-[#AF69FF]" />
            GAMING & SPORTS · DUO
            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              CARROM
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
            Register your duo (2 participants) for Carrom at FIESTRON 2026.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
            DUO REGISTRATION (2 PARTICIPANTS) · ENTRY FEE: ₹50
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
        >
          {/* COLLEGE / CONTINGENT DETAILS */}
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              College & Contingent Details
            </h2>

            <p className="mb-6 text-xs text-[#BCB3CB]">
              Duo event (2 participants per team) · Team Entry Fee:{" "}
              <strong>₹50</strong>.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Contingent College Name (CC)
                </label>
                <input
                  type="text"
                  name="contingentCollegeName"
                  value={formData.contingentCollegeName}
                  onChange={handleTeamMetaChange}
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
                  onChange={handleTeamMetaChange}
                  placeholder="Enter prnc name"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          {/* PLAYER 1 */}
          {renderPlayerSection(
            "player1",
            "Participant 1 (Team Lead)",
            "Enter details and upload College ID & Government ID for Participant 1."
          )}

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          {/* PLAYER 2 */}
          {renderPlayerSection(
            "player2",
            "Participant 2 (Partner)",
            "Enter details and upload College ID & Government ID for Participant 2."
          )}

          <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

          {/* PAYMENT QR CODE & PROOF SECTION */}
          <section className="p-6 sm:p-9">
            <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
              Entry Fee Payment (₹50)
            </h2>

            <p className="mb-6 text-sm leading-7 text-[#BCB3CB]">
              Tap the QR code to view it large and scan to pay the{" "}
              <strong>₹50</strong> team entry fee, then upload your payment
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
                    alt="Carrom ₹50 Payment QR Code"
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
                  TAP QR TO SCAN · ₹50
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

          {/* DIVIDER */}
          <div className="border-t border-[#D9B8FF]/15" />

          {/* SUBMIT */}
          <div className="p-6 text-center sm:p-9">
            <p className="mb-5 text-xs text-white/40">
              Entry Fee: ₹50 · Duo registration (2 participants). Please review
              both participants&apos; details and payment proof before submitting.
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
                Hang tight — uploading both players&apos; IDs and payment proof
                takes a few moments. Your registration is going through, so
                please don&apos;t close or refresh this tab.
              </p>
            )}

            <p className="mt-4 text-xs text-white/35">
              <span className="text-[#AF69FF]">*</span> Required fields
            </p>
          </div>
        </form>

        {/* BOTTOM TEXT */}
        <p className="mt-7 text-center font-['IBM_Plex_Mono',monospace] text-[0.65rem] font-semibold tracking-[0.18em] text-[#766A86]">
          FIESTRON 2026
          <span className="px-1.5 text-[#AF69FF]">•</span>
          K.C. COLLEGE, MUMBAI
        </p>
      </div>

      {/* ENLARGED QR CODE MODAL */}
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
              CARROM · DUO
            </p>
            <h3 className="mt-1 font-['Orbitron',sans-serif] text-lg font-bold text-white">
              SCAN TO PAY ₹50
            </h3>

            <div className="mx-auto mt-5 flex aspect-square w-full max-w-[270px] items-center justify-center overflow-hidden rounded-xl border border-[#D9B8FF]/25 bg-white p-3">
              <img
                src={QR_IMAGE_SRC}
                alt="Carrom ₹50 Payment QR Code Large View"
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