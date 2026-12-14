// import {
//   useState,
//   type FormEvent,
//   type ChangeEvent,
// } from "react";

// import { Link } from "react-router-dom";

// import {
//   ArrowLeft,
//   ArrowRight,
//   Upload,
//   CheckCircle2,
// } from "lucide-react";

// type RegistrationData = {
//   contingentCollegeName: string;
//   prncName: string;
//   p1Name: string;
//   p1Email: string;
//   p1Mobile: string;
//   p1CollegeId: File | null;
//   p1GovtId: File | null;
//   p2Name: string;
//   p2Email: string;
//   p2Mobile: string;
//   p2CollegeId: File | null;
//   p2GovtId: File | null;
// };

// type TextFieldName =
//   | "contingentCollegeName"
//   | "prncName"
//   | "p1Name"
//   | "p1Email"
//   | "p1Mobile"
//   | "p2Name"
//   | "p2Email"
//   | "p2Mobile";

// type FileField =
//   | "p1CollegeId"
//   | "p1GovtId"
//   | "p2CollegeId"
//   | "p2GovtId";

// const ENTRY_FEE = "Free (No Fee)";

// const initialData: RegistrationData = {
//   contingentCollegeName: "",
//   prncName: "",
//   p1Name: "",
//   p1Email: "",
//   p1Mobile: "",
//   p1CollegeId: null,
//   p1GovtId: null,
//   p2Name: "",
//   p2Email: "",
//   p2Mobile: "",
//   p2CollegeId: null,
//   p2GovtId: null,
// };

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

// export default function EscapeTheLogicTimelineRegistration() {
//   const [formData, setFormData] =
//     useState<RegistrationData>(initialData);

//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   function handleChange(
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

//   function handleFileChange(
//     e: ChangeEvent<HTMLInputElement>,
//     field: FileField
//   ) {
//     const file = e.target.files?.[0] ?? null;

//     if (!file) return;

//     const isCollegeId =
//       field === "p1CollegeId" || field === "p2CollegeId";

//     const allowedTypes = isCollegeId
//       ? ["image/jpeg", "image/png", "image/webp"]
//       : [
//           "application/pdf",
//           "image/jpeg",
//           "image/png",
//           "image/webp",
//         ];

//     if (!allowedTypes.includes(file.type)) {
//       alert(
//         isCollegeId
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

//     setFormData((prev) => ({
//       ...prev,
//       [field]: file,
//     }));
//   }

//   function renderFileUpload(
//     label: string,
//     field: FileField,
//     accept: string,
//     helperText: string
//   ) {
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
//               {formData[field]?.name || "Choose a file"}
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
//             onChange={(e) => handleFileChange(e, field)}
//           />
//         </label>
//       </div>
//     );
//   }

//   function renderTextField({
//     label,
//     name,
//     type = "text",
//     placeholder,
//     required = true,
//   }: {
//     label: string;
//     name: TextFieldName;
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
//           value={formData[name] ?? ""}
//           onChange={handleChange}
//           placeholder={placeholder || `Enter ${label.toLowerCase()}`}
//           className={inputClass}
//           required={required}
//         />
//       </div>
//     );
//   }

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();

//     const API_URL =
//       import.meta.env
//         .VITE_ESCAPE_THE_LOGIC_TIMELINE_REGISTRATION_API_URL;

//     if (!API_URL) {
//       alert("Registration service is currently unavailable.");
//       return;
//     }

//     try {
//       setSubmitting(true);

//       const payload = {
//         eventName: "Escape the Logic Timeline",
//         participationType: "2 Participants per Team",
//         entryFee: ENTRY_FEE,
//         contingentCollegeName: formData.contingentCollegeName,
//         prncName: formData.prncName,
//         participant1: {
//           name: formData.p1Name,
//           email: formData.p1Email,
//           mobileNumber: formData.p1Mobile,
//           collegeId: await convertFileToBase64(formData.p1CollegeId),
//           govtId: await convertFileToBase64(formData.p1GovtId),
//         },
//         participant2: {
//           name: formData.p2Name,
//           email: formData.p2Email,
//           mobileNumber: formData.p2Mobile,
//           collegeId: await convertFileToBase64(formData.p2CollegeId),
//           govtId: await convertFileToBase64(formData.p2GovtId),
//         },
//         // Flattened keys for convenience
//         p1Name: formData.p1Name,
//         p1Email: formData.p1Email,
//         p1Mobile: formData.p1Mobile,
//         p1CollegeId: await convertFileToBase64(formData.p1CollegeId),
//         p1GovtId: await convertFileToBase64(formData.p1GovtId),
//         p2Name: formData.p2Name,
//         p2Email: formData.p2Email,
//         p2Mobile: formData.p2Mobile,
//         p2CollegeId: await convertFileToBase64(formData.p2CollegeId),
//         p2GovtId: await convertFileToBase64(formData.p2GovtId),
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
//       setFormData(initialData);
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
//             Your Escape the Logic Timeline team registration (2 participants)
//             has been submitted. Thank you for registering for FIESTRON 2026!
//           </p>

//           <div className="mt-6 rounded-xl border border-[#AF69FF]/25 bg-[#080510]/65 p-4">
//             <p className="text-xs font-medium text-[#E3CCFF]">
//               Join the official Escape the Logic Timeline WhatsApp group for
//               updates:
//             </p>
//             <a
//               href="https://chat.whatsapp.com/GiK0qWT5ydkCqJRAP5tOGN?s=sw&p=a&iam=2"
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

//             TECHNICAL EVENT · 2 PARTICIPANTS PER TEAM

//             <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
//           </span>

//           <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3.1rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
//             ESCAPE THE LOGIC
//             <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
//               {" "}TIMELINE
//             </span>
//           </h1>

//           <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-[#BCB3CB]">
//             Register a team of 2 participants for Escape the Logic Timeline at
//             FIESTRON 2026. Details and IDs are required for both participants.
//           </p>

//           <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/30 bg-[#AF69FF]/10 px-4 py-2 font-['IBM_Plex_Mono',monospace] text-xs font-medium tracking-[0.08em] text-[#D9B8FF] shadow-[0_0_20px_rgba(175,105,255,0.12)]">
//             2 PARTICIPANTS PER TEAM · NO ENTRY FEE
//           </div>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px]"
//         >
//           {/* CONTINGENT / PRNC DETAILS */}
//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Contingent & Team Details
//             </h2>

//             <p className="mb-6 text-xs text-[#BCB3CB]">
//               2 participants per team · No entry fee required.
//             </p>

//             <div className="grid gap-5 sm:grid-cols-2">
//               {renderTextField({
//                 label: "Contingent College Name (CC)",
//                 name: "contingentCollegeName",
//                 placeholder: "Enter contingent college name",
//                 required: false,
//               })}

//               {renderTextField({
//                 label: "Prnc Name (Optional)",
//                 name: "prncName",
//                 placeholder: "Enter prnc name",
//                 required: false,
//               })}
//             </div>
//           </section>

//           <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//           {/* PARTICIPANT 1 DETAILS */}
//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Participant 1 Details
//             </h2>

//             <p className="mb-6 text-xs text-[#BCB3CB]">
//               Complete information and mandatory documents for Participant 1.
//             </p>

//             <div className="space-y-5">
//               {renderTextField({
//                 label: "Participant 1 Name",
//                 name: "p1Name",
//                 placeholder: "Enter participant 1 name",
//               })}

//               <div className="grid gap-5 sm:grid-cols-2">
//                 {renderTextField({
//                   label: "Participant 1 Email ID",
//                   name: "p1Email",
//                   type: "email",
//                   placeholder: "Enter participant 1 email ID",
//                 })}

//                 {renderTextField({
//                   label: "Participant 1 Mobile Number",
//                   name: "p1Mobile",
//                   type: "tel",
//                   placeholder: "Enter participant 1 mobile number",
//                 })}
//               </div>

//               <div className="grid gap-5 sm:grid-cols-2">
//                 {renderFileUpload(
//                   "Participant 1 College ID Card",
//                   "p1CollegeId",
//                   ".jpg,.jpeg,.png,.webp",
//                   "JPG, PNG or WEBP"
//                 )}

//                 {renderFileUpload(
//                   "Participant 1 Government ID",
//                   "p1GovtId",
//                   ".pdf,.jpg,.jpeg,.png,.webp",
//                   "PDF, JPG, PNG or WEBP"
//                 )}
//               </div>
//             </div>
//           </section>

//           <div className="mx-6 border-t border-[#D9B8FF]/15 sm:mx-9" />

//           {/* PARTICIPANT 2 DETAILS */}
//           <section className="p-6 sm:p-9">
//             <h2 className="mb-1.5 font-['Orbitron',sans-serif] text-[1.05rem] font-bold text-white">
//               Participant 2 Details
//             </h2>

//             <p className="mb-6 text-xs text-[#BCB3CB]">
//               Complete information and mandatory documents for Participant 2.
//             </p>

//             <div className="space-y-5">
//               {renderTextField({
//                 label: "Participant 2 Name",
//                 name: "p2Name",
//                 placeholder: "Enter participant 2 name",
//               })}

//               <div className="grid gap-5 sm:grid-cols-2">
//                 {renderTextField({
//                   label: "Participant 2 Email ID",
//                   name: "p2Email",
//                   type: "email",
//                   placeholder: "Enter participant 2 email ID",
//                 })}

//                 {renderTextField({
//                   label: "Participant 2 Mobile Number",
//                   name: "p2Mobile",
//                   type: "tel",
//                   placeholder: "Enter participant 2 mobile number",
//                 })}
//               </div>

//               <div className="grid gap-5 sm:grid-cols-2">
//                 {renderFileUpload(
//                   "Participant 2 College ID Card",
//                   "p2CollegeId",
//                   ".jpg,.jpeg,.png,.webp",
//                   "JPG, PNG or WEBP"
//                 )}

//                 {renderFileUpload(
//                   "Participant 2 Government ID",
//                   "p2GovtId",
//                   ".pdf,.jpg,.jpeg,.png,.webp",
//                   "PDF, JPG, PNG or WEBP"
//                 )}
//               </div>
//             </div>
//           </section>

//           <div className="border-t border-[#D9B8FF]/15" />

//           <div className="p-6 text-center sm:p-9">
//             <p className="mb-5 text-xs text-white/40">
//               Free entry · 2 participants per team. Please review both
//               participants&apos; details before submitting.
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
//                 Uploading IDs for both teammates and saving your team — give it
//                 a few moments and don&apos;t close or refresh this page.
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
//     </main>
//   );
// }


import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarClock, MapPin } from "lucide-react";

export default function EscapeTheLogicTimelineRegistration() {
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
            ESCAPE THE LOGIC
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              {" "}TIMELINE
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
            Online registrations for <strong className="text-white">Escape the Logic Timeline</strong> are now closed. You can still participate via{" "}
            <strong className="text-white">spot registration</strong> at the event venue—please check the event details page for exact timings and venue info.
          </p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-[#AF69FF]/20 bg-[#080510]/65 p-4">
              <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#C9A6FF]">
                <CalendarClock size={14} className="text-[#AF69FF]" />
                <span>TIMINGS</span>
              </div>
              <p className="text-xs leading-6 text-[#D4CEDE]">
                Check the official event schedule for exact reporting & round timings.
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
              to="/events/escape-the-logic-timeline"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#D9B8FF]/32 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-7 py-3.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-[0.08em] text-white shadow-[0_8px_30px_rgba(145,71,255,0.25)] transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              VIEW EVENT TIMINGS & DETAILS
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