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
//   QrCode,
//   Maximize2,
//   X,
//   Plus,
//   Trash2,
// } from "lucide-react";

// type MemberDetails = {
//   name: string;
//   email: string;
//   mobileNumber: string;
//   collegeId: File | null;
//   govtId: File | null;
// };

// type RegistrationData = {
//   participationMode: "Individual" | "Team";
//   teamName: string;
//   contingentCollegeName: string;
//   prncName: string;
//   members: MemberDetails[];
// };

// type MemberTextField = "name" | "email" | "mobileNumber";
// type MemberFileField = "collegeId" | "govtId";
// type TopTextField = "teamName" | "contingentCollegeName" | "prncName";

// const ENTRY_FEE = "₹50";
// const QR_IMAGE_SRC = "/payment.jpeg";

// function createEmptyMember(): MemberDetails {
//   return {
//     name: "",
//     email: "",
//     mobileNumber: "",
//     collegeId: null,
//     govtId: null,
//   };
// }

// function createInitialData(): RegistrationData {
//   return {
//     participationMode: "Individual",
//     teamName: "",
//     contingentCollegeName: "",
//     prncName: "",
//     members: [createEmptyMember()],
//   };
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

// export default function TechVerseRegistration() {
//   const [formData, setFormData] =
//     useState<RegistrationData>(createInitialData);
//   const [paymentProof, setPaymentProof] = useState<File | null>(null);
//   const [transactionId, setTransactionId] = useState("");
//   const [qrModalOpen, setQrModalOpen] = useState(false);

//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   const isIndividual = formData.participationMode === "Individual";
//   const activeMembers = isIndividual
//     ? formData.members.slice(0, 1)
//     : formData.members;
//   const selectedTeamSize = activeMembers.length;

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

//   function handleModeChange(mode: "Individual" | "Team") {
//     setFormData((prev) => ({
//       ...prev,
//       participationMode: mode,
//       teamName: mode === "Individual" ? "" : prev.teamName,
//       members:
//         mode === "Individual"
//           ? [prev.members[0] ?? createEmptyMember()]
//           : prev.members.length >= 2
//           ? prev.members
//           : [
//               prev.members[0] ?? createEmptyMember(),
//               createEmptyMember(),
//             ],
//     }));
//   }

//   function handleAddMember() {
//     setFormData((prev) => ({
//       ...prev,
//       members: [...prev.members, createEmptyMember()],
//     }));
//   }

//   function handleRemoveMember(memberIndex: number) {
//     setFormData((prev) => {
//       if (prev.members.length <= 2) return prev;
//       return {
//         ...prev,
//         members: prev.members.filter((_, idx) => idx !== memberIndex),
//       };
//     });
//   }

//   function handleTopChange(
//     e: ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   }

//   function handleMemberTextChange(
//     memberIndex: number,
//     field: MemberTextField,
//     value: string
//   ) {
//     setFormData((prev) => {
//       const nextMembers = [...prev.members];
//       nextMembers[memberIndex] = {
//         ...nextMembers[memberIndex],
//         [field]: value,
//       };
//       return {
//         ...prev,
//         members: nextMembers,
//       };
//     });
//   }

//   function handleMemberFileChange(
//     e: ChangeEvent<HTMLInputElement>,
//     memberIndex: number,
//     field: MemberFileField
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

//     setFormData((prev) => {
//       const nextMembers = [...prev.members];
//       nextMembers[memberIndex] = {
//         ...nextMembers[memberIndex],
//         [field]: file,
//       };
//       return {
//         ...prev,
//         members: nextMembers,
//       };
//     });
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

//   function renderTopTextField({
//     label,
//     name,
//     placeholder,
//     required = true,
//   }: {
//     label: string;
//     name: TopTextField;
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
//           type="text"
//           name={name}
//           value={formData[name]}
//           onChange={handleTopChange}
//           placeholder={placeholder || `Enter ${label.toLowerCase()}`}
//           className={inputClass}
//           required={required}
//         />
//       </div>
//     );
//   }

//   function renderMemberSection(member: MemberDetails, memberIndex: number) {
//     const memberNum = memberIndex + 1;
//     const heading = isIndividual
//       ? "Participant Details"
//       : memberNum === 1
//       ? "Member 1 Details (Team Lead)"
//       : `Member ${memberNum} Details`;

//     return (
//       <div key={memberNum}>
//         {memberIndex > 0 && (
//           <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />
//         )}

//         <section className="p-6 sm:p-9">
//           <div className="mb-1.5 flex items-center justify-between gap-3">
//             <h2 className="font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               {heading}
//             </h2>

//             {!isIndividual && formData.members.length > 2 && memberIndex > 0 && (
//               <button
//                 type="button"
//                 onClick={() => handleRemoveMember(memberIndex)}
//                 className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-1.5 font-['Space_Grotesk',sans-serif] text-xs font-medium text-red-300 transition hover:border-red-400/60 hover:bg-red-500/20 hover:text-white"
//               >
//                 <Trash2 size={13} />
//                 Remove
//               </button>
//             )}
//           </div>

//           <p className="mb-6 text-xs text-[#BCB3CB]">
//             Complete details and mandatory ID uploads for{" "}
//             {isIndividual ? "the participant" : `Member ${memberNum}`}.
//           </p>

//           <div className="space-y-5">
//             <div>
//               <label className={labelClass}>
//                 {isIndividual ? "Name" : `Member ${memberNum} Name`}
//                 <span className="ml-1 text-[#AF69FF]">*</span>
//               </label>
//               <input
//                 type="text"
//                 value={member.name}
//                 onChange={(e) =>
//                   handleMemberTextChange(memberIndex, "name", e.target.value)
//                 }
//                 placeholder={
//                   isIndividual
//                     ? "Enter full name"
//                     : `Enter member ${memberNum} full name`
//                 }
//                 className={inputClass}
//                 required
//               />
//             </div>

//             <div className="grid gap-5 sm:grid-cols-2">
//               <div>
//                 <label className={labelClass}>
//                   {isIndividual ? "Email ID" : `Member ${memberNum} Email ID`}
//                   <span className="ml-1 text-[#AF69FF]">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   value={member.email}
//                   onChange={(e) =>
//                     handleMemberTextChange(
//                       memberIndex,
//                       "email",
//                       e.target.value
//                     )
//                   }
//                   placeholder={
//                     isIndividual
//                       ? "Enter email ID"
//                       : `Enter member ${memberNum} email ID`
//                   }
//                   className={inputClass}
//                   required
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   {isIndividual
//                     ? "Mobile Number"
//                     : `Member ${memberNum} Mobile Number`}
//                   <span className="ml-1 text-[#AF69FF]">*</span>
//                 </label>
//                 <input
//                   type="tel"
//                   value={member.mobileNumber}
//                   onChange={(e) =>
//                     handleMemberTextChange(
//                       memberIndex,
//                       "mobileNumber",
//                       e.target.value
//                     )
//                   }
//                   placeholder={
//                     isIndividual
//                       ? "Enter mobile number"
//                       : `Enter member ${memberNum} mobile number`
//                   }
//                   className={inputClass}
//                   required
//                 />
//               </div>
//             </div>

//             <div className="grid gap-5 sm:grid-cols-2">
//               <div>
//                 <label className={labelClass}>
//                   {isIndividual
//                     ? "College ID Card"
//                     : `Member ${memberNum} College ID Card`}
//                   <span className="ml-1 text-[#AF69FF]">*</span>
//                 </label>

//                 <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#AF69FF]/30 bg-[#080510]/60 p-4 transition-all hover:border-[#AF69FF] hover:bg-[#AF69FF]/5">
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/20 bg-[#AF69FF]/10">
//                     <Upload
//                       size={18}
//                       className="text-[#D9B8FF] transition group-hover:text-white"
//                     />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="truncate font-['Space_Grotesk',sans-serif] text-sm text-white">
//                       {member.collegeId?.name || "Choose a file"}
//                     </p>

//                     <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
//                       JPG, PNG or WEBP · Max 4 MB
//                     </p>
//                   </div>

//                   <input
//                     type="file"
//                     accept=".jpg,.jpeg,.png,.webp"
//                     className="hidden"
//                     required
//                     onChange={(e) =>
//                       handleMemberFileChange(e, memberIndex, "collegeId")
//                     }
//                   />
//                 </label>
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   {isIndividual
//                     ? "Any Government ID"
//                     : `Member ${memberNum} Government ID`}
//                   <span className="ml-1 text-[#AF69FF]">*</span>
//                 </label>

//                 <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#AF69FF]/30 bg-[#080510]/60 p-4 transition-all hover:border-[#AF69FF] hover:bg-[#AF69FF]/5">
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/20 bg-[#AF69FF]/10">
//                     <Upload
//                       size={18}
//                       className="text-[#D9B8FF] transition group-hover:text-white"
//                     />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="truncate font-['Space_Grotesk',sans-serif] text-sm text-white">
//                       {member.govtId?.name || "Choose a file"}
//                     </p>

//                     <p className="mt-1 font-['Space_Grotesk',sans-serif] text-xs text-white/40">
//                       PDF, JPG, PNG or WEBP · Max 4 MB
//                     </p>
//                   </div>

//                   <input
//                     type="file"
//                     accept=".pdf,.jpg,.jpeg,.png,.webp"
//                     className="hidden"
//                     required
//                     onChange={(e) =>
//                       handleMemberFileChange(e, memberIndex, "govtId")
//                     }
//                   />
//                 </label>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     );
//   }

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();

//     const API_URL =
//       import.meta.env.VITE_TECHVERSE_REGISTRATION_API_URL;

//     if (!API_URL) {
//       alert("Registration service is currently unavailable.");
//       return;
//     }

//     try {
//       setSubmitting(true);

//       const serializedMembers = await Promise.all(
//         activeMembers.map(async (m, idx) => ({
//           memberNumber: idx + 1,
//           name: m.name.trim(),
//           email: m.email.trim(),
//           mobileNumber: m.mobileNumber.trim(),
//           collegeId: await convertFileToBase64(m.collegeId),
//           govtId: await convertFileToBase64(m.govtId),
//         }))
//       );

//       const first = serializedMembers[0] || {
//         name: "",
//         email: "",
//         mobileNumber: "",
//         collegeId: null,
//         govtId: null,
//       };

//       const participationType = isIndividual
//         ? "Individual (1 Member)"
//         : `Team (${selectedTeamSize} ${
//             selectedTeamSize === 1 ? "Member" : "Members"
//           } · No Limit)`;

//       const payload = {
//         eventName: "TechVerse",
//         participationMode: formData.participationMode,
//         participationType,
//         entryFee: ENTRY_FEE,
//         transactionId: transactionId.trim(),
//         paymentProof: await convertFileToBase64(paymentProof),
//         teamName: isIndividual ? "" : formData.teamName.trim(),
//         contingentCollegeName: formData.contingentCollegeName.trim(),
//         prncName: formData.prncName.trim(),
//         teamSize: String(selectedTeamSize),
//         // Lead / individual aliases
//         name: first.name,
//         email: first.email,
//         mobileNumber: first.mobileNumber,
//         collegeId: first.collegeId,
//         govtId: first.govtId,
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
//       setFormData(createInitialData());
//       setTransactionId("");
//       setPaymentProof(null);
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
//             Your TechVerse registration and payment proof have been submitted.
//             Thank you for registering for FIESTRON 2026!
//           </p>

//           <div className="mt-6 rounded-xl border border-[#AF69FF]/25 bg-[#080510]/65 p-4">
//             <p className="text-xs font-medium text-[#E3CCFF]">
//               Join the official TechVerse WhatsApp group for updates:
//             </p>
//             <a
//               href="https://chat.whatsapp.com/JHFy5nxXb1gBUDwTvESnfF?s=sw&p=a&iam=2"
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

//             TECHNICAL EVENT · INDIVIDUAL OR TEAM

//             <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
//           </span>

//           <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
//             TECH
//             <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
//               VERSE
//             </span>
//           </h1>

//           <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
//             Register individually or as a team for TechVerse at FIESTRON 2026.
//             Complete details and IDs are required for every participant.
//           </p>

//           <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
//             INDIVIDUAL OR TEAM · ENTRY FEE: ₹50
//           </div>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
//         >
//           {/* PARTICIPATION MODE & CONTINGENT DETAILS */}
//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Participation & Contingent Details
//             </h2>

//             <p className="mb-6 text-xs text-[#BCB3CB]">
//               Participate individually or as a team · Entry Fee:{" "}
//               <strong>₹50</strong>.
//             </p>

//             <div className="space-y-5">
//               <div>
//                 <label className={labelClass}>
//                   Participation Type
//                   <span className="ml-1 text-[#AF69FF]">*</span>
//                 </label>

//                 <div className="grid grid-cols-2 gap-3 sm:max-w-sm">
//                   {(["Individual", "Team"] as const).map((mode) => {
//                     const active = formData.participationMode === mode;
//                     return (
//                       <button
//                         key={mode}
//                         type="button"
//                         onClick={() => handleModeChange(mode)}
//                         className={`cursor-pointer rounded-xl border px-4 py-3 font-['Space_Grotesk',sans-serif] text-sm font-medium transition ${
//                           active
//                             ? "border-[#AF69FF] bg-[#AF69FF]/20 text-white shadow-[0_0_18px_rgba(175,105,255,0.2)]"
//                             : "border-[#AF69FF]/25 bg-[#080510]/60 text-[#BCB3CB] hover:border-[#AF69FF]/50 hover:text-white"
//                         }`}
//                       >
//                         {mode}
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               {!isIndividual && (
//                 <div>
//                   {renderTopTextField({
//                     label: "Team Name",
//                     name: "teamName",
//                     placeholder: "Enter team name",
//                     required: true,
//                   })}
//                 </div>
//               )}

//               <div className="grid gap-5 sm:grid-cols-2">
//                 {renderTopTextField({
//                   label: "Contingent College Name (CC)",
//                   name: "contingentCollegeName",
//                   placeholder: "Enter contingent college name",
//                   required: false,
//                 })}

//                 {renderTopTextField({
//                   label: "Prnc Name (Optional)",
//                   name: "prncName",
//                   placeholder: "Enter prnc name",
//                   required: false,
//                 })}
//               </div>
//             </div>
//           </section>

//           <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//           {/* INDIVIDUAL OR EACH TEAM MEMBER SECTION */}
//           {activeMembers.map((member, idx) => renderMemberSection(member, idx))}

//           {!isIndividual && (
//             <div className="px-6 pb-8 sm:px-9">
//               <button
//                 type="button"
//                 onClick={handleAddMember}
//                 className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#AF69FF]/40 bg-[#AF69FF]/12 px-5 py-3 font-['Space_Grotesk',sans-serif] text-sm font-medium text-[#E3CCFF] transition hover:border-[#AF69FF] hover:bg-[#AF69FF]/22 hover:text-white"
//               >
//                 <Plus size={16} />
//                 Add Another Member
//               </button>
//             </div>
//           )}

//           <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//           {/* ENTRY FEE PAYMENT (₹50) */}
//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Entry Fee Payment (₹50)
//             </h2>

//             <p className="mb-6 text-sm leading-7 text-[#BCB3CB]">
//               Tap the QR code to view it large and scan to pay the{" "}
//               <strong>₹50</strong> entry fee, then upload your payment
//               screenshot/receipt.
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
//                     alt="TechVerse ₹50 Payment QR Code"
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
//                   TAP QR TO SCAN · ₹50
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
//               Entry Fee: ₹50 · Individual or Team. Please review all details and
//               payment proof before submitting.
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
//                 {isIndividual
//                   ? "Uploading your IDs and payment proof — hang on for a few seconds and don't refresh this page."
//                   : `Please wait a moment — uploading IDs and payment proof for ${selectedTeamSize} team members takes a little time, your registration will go through. Please do not close or refresh this page.`}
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
//               TECHVERSE
//             </p>
//             <h3 className="mt-1 font-['Orbitron',sans-serif] text-lg font-bold text-white">
//               SCAN TO PAY ₹50
//             </h3>

//             <div className="mx-auto mt-5 flex aspect-square w-full max-w-[270px] items-center justify-center overflow-hidden rounded-xl border border-[#D9B8FF]/25 bg-white p-3">
//               <img
//                 src={QR_IMAGE_SRC}
//                 alt="TechVerse ₹50 Payment QR Code Large View"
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

export default function TechVerseRegistration() {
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
            TECHNICAL EVENT · SPOT REGISTRATION
            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            TECH
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              VERSE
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
            Online registrations for <strong className="text-white">TechVerse</strong> are now closed. You can still participate via{" "}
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
              to="/events/techverse"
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