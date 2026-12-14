// import {
//   useState,
//   useEffect,
//   type FormEvent,
//   type ChangeEvent,
// } from "react";

// import { Link } from "react-router-dom";

// import {
//   ArrowLeft,
//   ArrowRight,
//   Upload,
//   CheckCircle2,
//   Plus,
//   Trash2,
//   Users,
//   QrCode,
//   Maximize2,
//   X,
// } from "lucide-react";

// type RegistrationMode = "solo" | "crew";

// type MemberData = {
//   name: string;
//   email: string;
//   contingentCollegeName: string;
//   prncName: string;
//   mobileNumber: string;
//   collegeId: File | null;
//   govtId: File | null;
// };

// type FileField = "collegeId" | "govtId";

// const SOLO_ENTRY_FEE = "₹50";
// const CREW_ENTRY_FEE = "₹100";
// const QR_IMAGE_SRC = "/payment.jpeg";
// const MIN_CREW_SIZE = 2;
// const MAX_CREW_SIZE = 6;

// function getEntryFee(mode: RegistrationMode) {
//   return mode === "solo" ? SOLO_ENTRY_FEE : CREW_ENTRY_FEE;
// }

// function createEmptyMember(): MemberData {
//   return {
//     name: "",
//     email: "",
//     contingentCollegeName: "",
//     prncName: "",
//     mobileNumber: "",
//     collegeId: null,
//     govtId: null,
//   };
// }

// function createInitialMembers(mode: RegistrationMode): MemberData[] {
//   const count = mode === "solo" ? 1 : MIN_CREW_SIZE;
//   return Array.from({ length: count }, () => createEmptyMember());
// }

// const inputClass =
//   "w-full rounded-xl border border-[#AF69FF]/25 bg-[#080510]/70 px-4 py-3 font-['Space_Grotesk',sans-serif] text-sm text-white outline-none transition-all placeholder:text-[#8A819B] focus:border-[#AF69FF] focus:ring-2 focus:ring-[#AF69FF]/15";

// const labelClass =
//   "mb-2 block font-['Space_Grotesk',sans-serif] text-sm font-medium text-[#E3CCFF]";

// function convertFileToBase64(file: File | null) {
//   return new Promise<{
//     fileName: string;
//     mimeType: string;
//     base64: string;
//   } | null>((resolve, reject) => {
//     if (!file) {
//       resolve(null);
//       return;
//     }

//     const reader = new FileReader();

//     reader.onload = () => {
//       const result = reader.result as string;

//       resolve({
//         fileName: file.name,
//         mimeType: file.type,
//         base64: result.split(",")[1],
//       });
//     };

//     reader.onerror = () =>
//       reject(new Error("Could not read uploaded file."));

//     reader.readAsDataURL(file);
//   });
// }

// export default function LoopTheBeatRegistration() {
//   const [mode, setMode] = useState<RegistrationMode>("solo");
//   const [crewName, setCrewName] = useState("");
//   const [trackInfo, setTrackInfo] = useState("");
//   const [members, setMembers] = useState<MemberData[]>(() =>
//     createInitialMembers("solo")
//   );
//   const [paymentProof, setPaymentProof] = useState<File | null>(null);
//   const [transactionId, setTransactionId] = useState("");
//   const [qrModalOpen, setQrModalOpen] = useState(false);

//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   const activeEntryFee = getEntryFee(mode);

//   useEffect(() => {
//     if (!qrModalOpen) return;

//     function handleKeyDown(e: KeyboardEvent) {
//       if (e.key === "Escape") {
//         setQrModalOpen(false);
//       }
//     }

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [qrModalOpen]);

//   function handleModeChange(nextMode: RegistrationMode) {
//     setMode(nextMode);
//     if (nextMode === "solo") {
//       setCrewName("");
//       setMembers([createEmptyMember()]);
//     } else {
//       setMembers((prev) =>
//         prev.length >= MIN_CREW_SIZE
//           ? prev.slice(0, MAX_CREW_SIZE)
//           : Array.from({ length: MIN_CREW_SIZE }, () => createEmptyMember())
//       );
//     }
//   }

//   function setCrewSize(nextSize: number) {
//     const clamped = Math.min(MAX_CREW_SIZE, Math.max(MIN_CREW_SIZE, nextSize));

//     setMembers((prev) => {
//       if (clamped === prev.length) return prev;
//       if (clamped > prev.length) {
//         const extra = Array.from(
//           { length: clamped - prev.length },
//           () => createEmptyMember()
//         );
//         return [...prev, ...extra];
//       }
//       return prev.slice(0, clamped);
//     });
//   }

//   function handleCrewSizeChange(e: ChangeEvent<HTMLInputElement>) {
//     const rawValue = e.target.value;
//     if (rawValue === "") return;

//     const parsed = parseInt(rawValue, 10);
//     if (Number.isNaN(parsed)) return;

//     if (parsed < MIN_CREW_SIZE) {
//       alert(
//         `Loop the Beat crew requires at least ${MIN_CREW_SIZE} participants.`
//       );
//       setCrewSize(MIN_CREW_SIZE);
//       return;
//     }

//     if (parsed > MAX_CREW_SIZE) {
//       alert(
//         `Loop the Beat crew allows a maximum of ${MAX_CREW_SIZE} participants.`
//       );
//       setCrewSize(MAX_CREW_SIZE);
//       return;
//     }

//     setCrewSize(parsed);
//   }

//   function handleAddMember() {
//     if (members.length >= MAX_CREW_SIZE) {
//       alert(
//         `Maximum ${MAX_CREW_SIZE} participants are allowed in a crew for Loop the Beat.`
//       );
//       return;
//     }
//     setMembers((prev) => [...prev, createEmptyMember()]);
//   }

//   function handleRemoveMember(index: number) {
//     if (members.length <= MIN_CREW_SIZE) {
//       alert(
//         `Minimum ${MIN_CREW_SIZE} participants are required in a crew for Loop the Beat.`
//       );
//       return;
//     }
//     setMembers((prev) => prev.filter((_, i) => i !== index));
//   }

//   function handleMemberChange(
//     index: number,
//     e: ChangeEvent<HTMLInputElement>
//   ) {
//     const { name, value } = e.target;

//     setMembers((prev) =>
//       prev.map((member, i) =>
//         i === index ? { ...member, [name]: value } : member
//       )
//     );
//   }

//   function handleFileChange(
//     index: number,
//     e: ChangeEvent<HTMLInputElement>,
//     field: FileField
//   ) {
//     const file = e.target.files?.[0] ?? null;

//     if (!file) return;

//     const allowedTypes =
//       field === "collegeId"
//         ? ["image/jpeg", "image/png", "image/webp"]
//         : [
//             "application/pdf",
//             "image/jpeg",
//             "image/png",
//             "image/webp",
//           ];

//     if (!allowedTypes.includes(file.type)) {
//       alert(
//         field === "collegeId"
//           ? "Only JPG, PNG and WEBP images are allowed for the College ID Card."
//           : "Only PDF, JPG, PNG and WEBP files are allowed for the Government ID."
//       );

//       e.target.value = "";
//       return;
//     }

//     if (file.size > 4 * 1024 * 1024) {
//       alert("File size must not exceed 4 MB.");
//       e.target.value = "";
//       return;
//     }

//     setMembers((prev) =>
//       prev.map((member, i) =>
//         i === index ? { ...member, [field]: file } : member
//       )
//     );
//   }

//   function handlePaymentProofChange(e: ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0] ?? null;
//     if (!file) return;

//     const allowedTypes = [
//       "application/pdf",
//       "image/jpeg",
//       "image/png",
//       "image/webp",
//     ];

//     if (!allowedTypes.includes(file.type)) {
//       alert(
//         "Only PDF, JPG, PNG and WEBP files are allowed for the Payment Proof."
//       );
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 4 * 1024 * 1024) {
//       alert("File size must not exceed 4 MB.");
//       e.target.value = "";
//       return;
//     }

//     setPaymentProof(file);
//   }

//   function renderFileUpload(
//     index: number,
//     label: string,
//     field: FileField,
//     accept: string,
//     helperText: string
//   ) {
//     const selectedFile = members[index][field];

//     return (
//       <div>
//         <label className={labelClass}>
//           {label}
//           <span className="ml-1 text-[#AF69FF]">*</span>
//         </label>

//         <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#AF69FF]/30 bg-[#080510]/60 p-4 transition-all hover:border-[#AF69FF] hover:bg-[#AF69FF]/5">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/20 bg-[#AF69FF]/10">
//             <Upload
//               size={18}
//               className="text-[#D9B8FF] transition group-hover:text-white"
//             />
//           </div>

//           <div className="min-w-0">
//             <p className="truncate font-['Space_Grotesk',sans-serif] text-sm text-white">
//               {selectedFile?.name || "Choose a file"}
//             </p>

//             <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
//               {helperText} · Max 4 MB
//             </p>
//           </div>

//           <input
//             type="file"
//             accept={accept}
//             className="hidden"
//             required
//             onChange={(e) => handleFileChange(index, e, field)}
//           />
//         </label>
//       </div>
//     );
//   }

//   function renderMemberTextField({
//     index,
//     label,
//     name,
//     type = "text",
//     placeholder,
//     required = true,
//   }: {
//     index: number;
//     label: string;
//     name: keyof Omit<MemberData, "collegeId" | "govtId">;
//     type?: string;
//     placeholder?: string;
//     required?: boolean;
//   }) {
//     return (
//       <div>
//         <label className={labelClass}>
//           {label}
//           {required && (
//             <span className="ml-1 text-[#AF69FF]">*</span>
//           )}
//         </label>

//         <input
//           type={type}
//           name={name}
//           value={members[index][name]}
//           onChange={(e) => handleMemberChange(index, e)}
//           placeholder={placeholder || `Enter ${label.toLowerCase()}`}
//           className={inputClass}
//           required={required}
//         />
//       </div>
//     );
//   }

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();

//     if (
//       mode === "crew" &&
//       (members.length < MIN_CREW_SIZE || members.length > MAX_CREW_SIZE)
//     ) {
//       alert(
//         `Loop the Beat crew requires ${MIN_CREW_SIZE} to ${MAX_CREW_SIZE} participants.`
//       );
//       return;
//     }

//     const API_URL =
//       import.meta.env.VITE_LOOP_THE_BEAT_REGISTRATION_API_URL;

//     if (!API_URL) {
//       alert("Registration service is currently unavailable.");
//       return;
//     }

//     try {
//       setSubmitting(true);

//       const serializedMembers = await Promise.all(
//         members.map(async (member) => ({
//           name: member.name.trim(),
//           email: member.email.trim(),
//           contingentCollegeName: member.contingentCollegeName.trim(),
//           prncName: member.prncName.trim(),
//           mobileNumber: member.mobileNumber.trim(),
//           collegeId: await convertFileToBase64(member.collegeId),
//           govtId: await convertFileToBase64(member.govtId),
//         }))
//       );

//       const lead = serializedMembers[0] || {
//         name: "",
//         email: "",
//         contingentCollegeName: "",
//         prncName: "",
//         mobileNumber: "",
//         collegeId: null,
//         govtId: null,
//       };

//       const participationType =
//         mode === "solo"
//           ? "1 Participant (Solo)"
//           : `Crew (${serializedMembers.length} Members · 2–6 per crew)`;

//       const payload = {
//         eventName: "Loop the Beat",
//         participationMode: mode === "solo" ? "Solo" : "Crew",
//         participationType,
//         entryFee: getEntryFee(mode),
//         transactionId: transactionId.trim(),
//         paymentProof: await convertFileToBase64(paymentProof),
//         mode,
//         crewName: mode === "crew" ? crewName.trim() : "",
//         crewSize: mode === "crew" ? serializedMembers.length : 1,
//         trackInfo: trackInfo.trim(),
//         name: lead.name,
//         email: lead.email,
//         contingentCollegeName: lead.contingentCollegeName,
//         prncName: lead.prncName,
//         mobileNumber: lead.mobileNumber,
//         collegeId: lead.collegeId,
//         govtId: lead.govtId,
//         members: serializedMembers,
//       };

//       await fetch(API_URL, {
//         method: "POST",
//         mode: "no-cors",
//         headers: {
//           "Content-Type": "text/plain;charset=utf-8",
//         },
//         body: JSON.stringify(payload),
//       });

//       setSubmitted(true);
//       setMode("solo");
//       setCrewName("");
//       setTrackInfo("");
//       setTransactionId("");
//       setPaymentProof(null);
//       setMembers(createInitialMembers("solo"));
//     } catch (error) {
//       console.error("Registration error:", error);
//       alert("Unable to submit your registration. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   if (submitted) {
//     return (
//       <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080510] px-6 font-['Space_Grotesk',sans-serif] text-white">
//         <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9147FF]/15 blur-[130px]" />

//         <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#D9B8FF]/20 bg-gradient-to-br from-[#2A1350]/80 to-[#0F0818]/90 p-8 text-center shadow-2xl backdrop-blur-2xl sm:p-12">
//           <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10">
//             <CheckCircle2
//               size={38}
//               className="text-[#D9B8FF]"
//             />
//           </div>

//           <p className="mb-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-[0.28em] text-[#C9A6FF]">
//             FIESTRON 2026
//           </p>

//           <h1 className="font-['Orbitron',sans-serif] text-2xl font-bold sm:text-3xl">
//             Form Submitted!
//           </h1>

//           <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#BCB3CB]">
//             Your Loop the Beat registration and payment proof have been
//             submitted. Thank you for registering for FIESTRON 2026!
//           </p>

//           <div className="mt-6 rounded-xl border border-[#AF69FF]/25 bg-[#080510]/65 p-4">
//             <p className="text-xs font-medium text-[#E3CCFF]">
//               Join the official Loop the Beat WhatsApp group for updates:
//             </p>
//             <a
//               href="https://chat.whatsapp.com/IYx7rKFvLITH6JcqLRyRbU?s=sw&p=a&iam=2"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/15 px-5 py-2.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-[#6BFF9C] transition hover:bg-[#25D366]/25"
//             >
//               JOIN WHATSAPP GROUP
//               <ArrowRight size={15} />
//             </a>
//           </div>

//           <Link
//             to="/home"
//             className="mt-9 inline-flex items-center gap-2 rounded-xl border border-[#D9B8FF]/30 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-7 py-3 font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-white transition hover:brightness-110 hover:shadow-[0_0_25px_rgba(175,105,255,0.25)]"
//           >
//             BACK TO HOME
//             <ArrowRight size={16} />
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-[#080510] px-4 pb-24 pt-24 font-['Space_Grotesk',sans-serif] text-white sm:px-8 sm:pt-28">
//       <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-[#9147FF]/10 blur-[150px]" />

//       <Link
//         to="/home"
//         className="group absolute left-6 top-8 z-20 inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-[#CDBBE8] no-underline transition-all duration-200 hover:-translate-x-[3px] hover:text-white sm:left-12"
//       >
//         <ArrowLeft size={16} />
//         <span>Back to Home</span>
//       </Link>

//       <div className="relative z-10 mx-auto max-w-4xl">
//         <div className="mx-auto mb-11 max-w-2xl text-center">
//           <span className="mb-4 inline-flex items-center justify-center gap-3 font-['IBM_Plex_Mono',monospace] text-[0.7rem] font-semibold tracking-[0.28em] text-[#C9A6FF]">
//             <span className="h-px w-[26px] bg-gradient-to-r from-transparent to-[#AF69FF]" />

//             NON-TECHNICAL EVENT · SOLO OR 2–6 MEMBERS

//             <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
//           </span>

//           <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
//             LOOP THE
//             <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
//               {" "}BEAT
//             </span>
//           </h1>

//           <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
//             Register as a solo dancer or with a crew of 2–6 members
//             for Loop the Beat at FIESTRON 2026.
//           </p>

//           <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
//             SOLO: {SOLO_ENTRY_FEE} · CREW (2–6): {CREW_ENTRY_FEE}
//           </div>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
//         >
//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Participation Details
//             </h2>

//             <p className="mb-6 text-xs text-[#BCB3CB]">
//               Solo entry fee: <strong>{SOLO_ENTRY_FEE}</strong> · Crew (2–6 members) entry fee:{" "}
//               <strong>{CREW_ENTRY_FEE}</strong>.
//             </p>

//             <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               <button
//                 type="button"
//                 onClick={() => handleModeChange("solo")}
//                 className={`rounded-xl border px-4 py-3 text-left transition-all ${
//                   mode === "solo"
//                     ? "border-[#AF69FF] bg-[#AF69FF]/15 shadow-[0_0_20px_rgba(175,105,255,0.2)]"
//                     : "border-[#AF69FF]/25 bg-[#080510]/60 hover:border-[#AF69FF]/50"
//                 }`}
//               >
//                 <span className="block font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-white">
//                   SOLO
//                 </span>
//                 <span className="mt-1 block text-xs text-[#BCB3CB]">
//                   1 participant · Entry fee: {SOLO_ENTRY_FEE}
//                 </span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => handleModeChange("crew")}
//                 className={`rounded-xl border px-4 py-3 text-left transition-all ${
//                   mode === "crew"
//                     ? "border-[#AF69FF] bg-[#AF69FF]/15 shadow-[0_0_20px_rgba(175,105,255,0.2)]"
//                     : "border-[#AF69FF]/25 bg-[#080510]/60 hover:border-[#AF69FF]/50"
//                 }`}
//               >
//                 <span className="block font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-white">
//                   CREW (2–6 MEMBERS)
//                 </span>
//                 <span className="mt-1 block text-xs text-[#BCB3CB]">
//                   2 to 6 dancers · Entry fee: {CREW_ENTRY_FEE}
//                 </span>
//               </button>
//             </div>

//             {mode === "crew" && (
//               <div className="mb-6 grid gap-5 sm:grid-cols-2">
//                 <div>
//                   <label className={labelClass}>
//                     Crew Name
//                     <span className="ml-1 text-[#AF69FF]">*</span>
//                   </label>

//                   <input
//                     type="text"
//                     value={crewName}
//                     onChange={(e) => setCrewName(e.target.value)}
//                     placeholder="Enter crew name"
//                     className={inputClass}
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className={labelClass}>
//                     Number of Crew Members (2–6)
//                     <span className="ml-1 text-[#AF69FF]">*</span>
//                   </label>

//                   <div className="flex items-center gap-2.5">
//                     <input
//                       type="number"
//                       min={MIN_CREW_SIZE}
//                       max={MAX_CREW_SIZE}
//                       value={members.length}
//                       onChange={handleCrewSizeChange}
//                       className={inputClass}
//                       required
//                     />

//                     <button
//                       type="button"
//                       onClick={handleAddMember}
//                       disabled={members.length >= MAX_CREW_SIZE}
//                       title="Add another crew member (max 6)"
//                       className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#AF69FF]/40 bg-[#AF69FF]/15 px-4 py-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold text-[#E3CCFF] transition hover:border-[#AF69FF] hover:bg-[#AF69FF]/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
//                     >
//                       <Plus size={16} />
//                       <span>ADD</span>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div>
//               <label className={labelClass}>
//                 Dance Style / Track Note (Optional)
//               </label>

//               <input
//                 type="text"
//                 value={trackInfo}
//                 onChange={(e) => setTrackInfo(e.target.value)}
//                 placeholder="e.g., Hip-Hop, Freestyle, Crew Mix"
//                 className={inputClass}
//               />
//             </div>
//           </section>

//           {members.map((_, index) => (
//             <div key={index}>
//               <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//               <section className="p-6 sm:p-9">
//                 <div className="mb-6 flex items-center justify-between gap-4">
//                   <div className="flex items-center gap-2.5">
//                     <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#AF69FF]/30 bg-[#AF69FF]/15 text-[#D9B8FF]">
//                       <Users size={15} />
//                     </span>

//                     <div>
//                       <h2 className="font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//                         {mode === "solo"
//                           ? "Participant Information"
//                           : `Participant ${index + 1} Information`}
//                       </h2>
//                       <p className="text-xs text-[#BCB3CB]">
//                         {mode === "solo"
//                           ? "1 participant only · All uploaded documents are mandatory."
//                           : index === 0
//                             ? "Crew Lead / Member 1 · All uploaded documents are mandatory."
//                             : `Crew Member ${index + 1} · All uploaded documents are mandatory.`}
//                       </p>
//                     </div>
//                   </div>

//                   {mode === "crew" && members.length > MIN_CREW_SIZE && (
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveMember(index)}
//                       className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-1.5 font-['IBM_Plex_Mono',monospace] text-xs text-red-300 transition hover:border-red-400/50 hover:bg-red-500/20"
//                     >
//                       <Trash2 size={14} />
//                       <span>Remove</span>
//                     </button>
//                   )}
//                 </div>

//                 <div className="space-y-5">
//                   {renderMemberTextField({
//                     index,
//                     label: "Name",
//                     name: "name",
//                   })}

//                   {renderMemberTextField({
//                     index,
//                     label: "Email ID",
//                     name: "email",
//                     type: "email",
//                     placeholder: "Enter email ID",
//                   })}

//                   {renderMemberTextField({
//                     index,
//                     label: "Contingent College Name (CC)",
//                     name: "contingentCollegeName",
//                     placeholder: "Enter contingent college name",
//                     required: false,
//                   })}

//                   {renderMemberTextField({
//                     index,
//                     label: "Prnc Name (Optional)",
//                     name: "prncName",
//                     placeholder: "Enter prnc name",
//                     required: false,
//                   })}

//                   {renderMemberTextField({
//                     index,
//                     label: "Mobile Number",
//                     name: "mobileNumber",
//                     type: "tel",
//                     placeholder: "Enter mobile number",
//                   })}
//                 </div>

//                 <div className="mt-7">
//                   <h3 className="mb-4 font-['Orbitron',sans-serif] text-xs font-semibold tracking-wider text-[#D9B8FF]">
//                     {mode === "solo"
//                       ? "DOCUMENT UPLOADS"
//                       : `PARTICIPANT ${index + 1} DOCUMENT UPLOADS`}
//                   </h3>

//                   <div className="grid gap-5 sm:grid-cols-2">
//                     {renderFileUpload(
//                       index,
//                       "College ID Card",
//                       "collegeId",
//                       ".jpg,.jpeg,.png,.webp",
//                       "JPG, PNG or WEBP"
//                     )}

//                     {renderFileUpload(
//                       index,
//                       "Any Government ID",
//                       "govtId",
//                       ".pdf,.jpg,.jpeg,.png,.webp",
//                       "PDF, JPG, PNG or WEBP"
//                     )}
//                   </div>
//                 </div>
//               </section>
//             </div>
//           ))}

//           {mode === "crew" && (
//             <>
//               <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//               <div className="px-6 pt-6 sm:px-9">
//                 <button
//                   type="button"
//                   onClick={handleAddMember}
//                   disabled={members.length >= MAX_CREW_SIZE}
//                   className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#AF69FF]/45 bg-[#AF69FF]/10 py-3.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-wider text-[#E3CCFF] transition hover:border-[#AF69FF] hover:bg-[#AF69FF]/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   <Plus size={17} />
//                   <span>
//                     ADD ANOTHER PARTICIPANT ({members.length} / {MAX_CREW_SIZE})
//                   </span>
//                 </button>
//               </div>
//             </>
//           )}

//           {/* Payment QR Code & Proof Section */}
//           <div className="mx-6 mt-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Entry Fee Payment ({activeEntryFee})
//             </h2>

//             <p className="mb-6 text-sm leading-7 text-[#BCB3CB]">
//               Tap the QR code to view it large and scan to pay the{" "}
//               <strong>{activeEntryFee}</strong> entry fee, then upload your
//               payment screenshot/receipt.
//             </p>

//             <div className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
//               <div className="flex flex-col items-center justify-center rounded-2xl border border-[#AF69FF]/30 bg-[#080510]/80 p-4 text-center">
//                 <button
//                   type="button"
//                   onClick={() => setQrModalOpen(true)}
//                   aria-label="Enlarge payment QR code to scan"
//                   className="group relative flex h-44 w-44 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-[#D9B8FF]/20 bg-white p-2 transition hover:border-[#AF69FF] hover:shadow-[0_0_24px_rgba(175,105,255,0.3)]"
//                 >
//                   <img
//                     src={QR_IMAGE_SRC}
//                     alt={`Loop the Beat ${activeEntryFee} Payment QR Code`}
//                     className="h-full w-full object-contain"
//                     onError={(e) => {
//                       e.currentTarget.style.display = "none";
//                     }}
//                   />
//                   <div className="pointer-events-none absolute inset-0 -z-10 flex flex-col items-center justify-center text-xs text-gray-500">
//                     <QrCode size={32} className="mb-1 text-[#7A2FD6]" />
//                     <span>QR Code</span>
//                   </div>

//                   <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-[#080510]/85 px-2 py-1 font-['IBM_Plex_Mono',monospace] text-[10px] font-semibold text-[#E3CCFF] opacity-90 transition group-hover:opacity-100">
//                     <Maximize2 size={11} />
//                     ZOOM
//                   </span>
//                 </button>

//                 <span className="mt-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-wider text-[#D9B8FF]">
//                   TAP QR TO SCAN · {activeEntryFee}
//                 </span>
//               </div>

//               <div className="space-y-5">
//                 <div>
//                   <label className={labelClass}>
//                     UPI Transaction ID / Reference No. (Optional)
//                   </label>

//                   <input
//                     type="text"
//                     value={transactionId}
//                     onChange={(e) => setTransactionId(e.target.value)}
//                     placeholder="Enter 12-digit UPI UTR / transaction ID"
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label className={labelClass}>
//                     Payment Proof Screenshot / Receipt
//                     <span className="ml-1 text-[#AF69FF]">*</span>
//                   </label>

//                   <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#AF69FF]/30 bg-[#080510]/60 p-4 transition-all hover:border-[#AF69FF] hover:bg-[#AF69FF]/5">
//                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/20 bg-[#AF69FF]/10">
//                       <Upload
//                         size={18}
//                         className="text-[#D9B8FF] transition group-hover:text-white"
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <p className="truncate font-['Space_Grotesk',sans-serif] text-sm text-white">
//                         {paymentProof?.name || "Upload payment proof"}
//                       </p>

//                       <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
//                         PDF, JPG, PNG or WEBP · Max 4 MB
//                       </p>
//                     </div>

//                     <input
//                       type="file"
//                       accept=".pdf,.jpg,.jpeg,.png,.webp"
//                       className="hidden"
//                       required
//                       onChange={handlePaymentProofChange}
//                     />
//                   </label>
//                 </div>
//               </div>
//             </div>
//           </section>

//           <div className="border-t border-[#D9B8FF]/15" />

//           <div className="p-6 text-center sm:p-9">
//             <p className="mb-5 text-xs text-white/40">
//               Entry fee: {activeEntryFee} ·{" "}
//               {mode === "solo"
//                 ? "1 participant (solo)"
//                 : `${members.length} participants in crew (2–6 allowed)`}
//               . Please review all details and payment proof before submitting.
//             </p>

//             <button
//               type="submit"
//               disabled={submitting}
//               className="inline-flex w-full items-center justify-center gap-3 rounded-[10px] border border-[#D9B8FF]/32 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-8 py-4 font-['Orbitron',sans-serif] text-[0.85rem] font-bold tracking-[0.06em] text-white shadow-[0_8px_30px_rgba(145,71,255,0.2)] transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_28px_rgba(145,71,255,0.38)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
//             >
//               {submitting
//                 ? "SUBMITTING..."
//                 : "SUBMIT REGISTRATION"}

//               <ArrowRight size={17} />
//             </button>

//             {submitting && (
//               <p className="mt-4 animate-pulse font-['IBM_Plex_Mono',monospace] text-xs font-medium text-[#D9B8FF]">
//                 {mode === "solo"
//                   ? "Uploading your IDs and payment proof — give it a few seconds and don't refresh this page."
//                   : `Please wait a moment — uploading IDs and payment proof for ${members.length} crew members takes a little time, your registration will go through. Please do not close or refresh this page.`}
//               </p>
//             )}

//             <p className="mt-4 text-xs text-white/35">
//               <span className="text-[#AF69FF]">*</span> Required fields
//             </p>
//           </div>
//         </form>

//         <p className="mt-7 text-center font-['IBM_Plex_Mono',monospace] text-[0.65rem] font-semibold tracking-[0.18em] text-[#766A86]">
//           FIESTRON 2026
//           <span className="px-1.5 text-[#AF69FF]">•</span>
//           K.C. COLLEGE, MUMBAI
//         </p>
//       </div>

//       {/* Enlarged QR Code Modal */}
//       {qrModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Enlarged Payment QR Code"
//           onClick={() => setQrModalOpen(false)}
//         >
//           <div
//             className="relative w-full max-w-sm rounded-2xl border border-[#D9B8FF]/30 bg-gradient-to-br from-[#2A1350]/95 to-[#0F0818]/95 p-6 text-center shadow-2xl"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               type="button"
//               onClick={() => setQrModalOpen(false)}
//               aria-label="Close QR code preview"
//               className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#AF69FF]/30 bg-[#080510]/80 text-[#E3CCFF] transition hover:border-[#AF69FF] hover:text-white"
//             >
//               <X size={18} />
//             </button>

//             <p className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-[0.22em] text-[#C9A6FF]">
//               LOOP THE BEAT
//             </p>
//             <h3 className="mt-1 font-['Orbitron',sans-serif] text-lg font-bold text-white">
//               SCAN TO PAY {activeEntryFee}
//             </h3>

//             <div className="mx-auto mt-5 flex aspect-square w-full max-w-[270px] items-center justify-center overflow-hidden rounded-xl border border-[#D9B8FF]/25 bg-white p-3">
//               <img
//                 src={QR_IMAGE_SRC}
//                 alt={`Loop the Beat ${activeEntryFee} Payment QR Code Large View`}
//                 className="h-full w-full object-contain"
//               />
//             </div>

//             <p className="mt-4 text-xs text-[#BCB3CB]">
//               Take a screenshot of your payment confirmation and upload it
//               under <strong>Payment Proof</strong>.
//             </p>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }

import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarClock, MapPin } from "lucide-react";

export default function LoopTheBeatRegistration() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080510] px-4 py-24 font-['Space_Grotesk',sans-serif] text-white sm:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-[#9147FF]/12 blur-[150px]" />

      <Link
        to="/home"
        className="group absolute left-6 top-8 z-20 inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-[#CDBBE8] no-underline transition-all duration-200 hover:-translate-x-[3px] hover:text-white sm:left-12"
      >
        <ArrowLeft size={16} />
        <span>Back to Home</span>
      </Link>

      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-8 text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 font-['IBM_Plex_Mono',monospace] text-[0.7rem] font-semibold tracking-[0.28em] text-[#C9A6FF]">
            <span className="h-px w-[26px] bg-gradient-to-r from-transparent to-[#AF69FF]" />
            NON-TECHNICAL EVENT · SPOT REGISTRATION
            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            LOOP THE
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              {" "}BEAT
            </span>
          </h1>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px] sm:p-10">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/35 bg-[#AF69FF]/12 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#D9B8FF]">
            ONLINE REGISTRATION CLOSED
          </div>

          <h2 className="font-['Orbitron',sans-serif] text-xl font-bold text-white sm:text-2xl">
            Spot Registration Open at Venue
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#BCB3CB] sm:text-base">
            Online registrations for <strong className="text-white">Loop the Beat</strong> are now closed. You can still participate via{" "}
            <strong className="text-white">spot registration</strong> at the event venue—please check the event details page for exact timings and venue info.
          </p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-[#AF69FF]/20 bg-[#080510]/65 p-4">
              <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#C9A6FF]">
                <CalendarClock size={14} className="text-[#AF69FF]" />
                <span>TIMINGS</span>
              </div>
              <p className="text-xs leading-6 text-[#D4CEDE]">
                Check the official event schedule for exact reporting &amp; round timings.
              </p>
            </div>

            <div className="rounded-xl border border-[#AF69FF]/20 bg-[#080510]/65 p-4">
              <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#C9A6FF]">
                <MapPin size={14} className="text-[#AF69FF]" />
                <span>SPOT ENTRY</span>
              </div>
              <p className="text-xs leading-6 text-[#D4CEDE]">
                Arrive early at the venue with your College ID Card and any valid Government ID for on-the-spot registration.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/events/loop-the-beat"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#D9B8FF]/32 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-7 py-3.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-[0.08em] text-white shadow-[0_8px_30px_rgba(145,71,255,0.25)] transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              VIEW EVENT TIMINGS &amp; DETAILS
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/home"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-white/15 bg-white/5 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#D4CEDE] transition hover:border-[#AF69FF]/40 hover:text-white sm:w-auto"
            >
              BACK TO HOME
            </Link>
          </div>
        </div>

        <p className="mt-7 text-center font-['IBM_Plex_Mono',monospace] text-[0.65rem] font-semibold tracking-[0.18em] text-[#766A86]">
          FIESTRON 2026
          <span className="px-1.5 text-[#AF69FF]">•</span>
          K.C. COLLEGE, MUMBAI
        </p>
      </div>
    </main>
  );
}