// import { useState } from "react";
// import axios from "axios";

// function EmailModal({event,onClose}){

//   const [email,setEmail] = useState("");
//   const [consent,setConsent] = useState(false);

//   const handleSubmit = async () => {

//     if(!email) return alert("Enter email");

//     await axios.post("http://localhost:5009/api/tickets",{
//       email,
//       eventId:event._id,
//       consent
//     });

//     window.open(event.eventUrl,"_blank");

//     onClose();

//   };

//   return(

//     <div style={{
//       position:"fixed",
//       top:0,
//       left:0,
//       width:"100%",
//       height:"100%",
//       background:"rgba(0,0,0,0.5)",
//       display:"flex",
//       justifyContent:"center",
//       alignItems:"center"
//     }}>

//       <div style={{background:"white",padding:"20px"}}>

//         <h3>Enter Email</h3>

//         <input
//         value={email}
//         onChange={(e)=>setEmail(e.target.value)}
//         placeholder="Enter email"
//         />

//         <div>

//           <input
//           type="checkbox"
//           checked={consent}
//           onChange={()=>setConsent(!consent)}
//           />

//           I agree to receive updates

//         </div>

//         <button onClick={handleSubmit}>
//           Continue
//         </button>

//         <button onClick={onClose}>
//           Cancel
//         </button>

//       </div>

//     </div>

//   )

// }

// export default EmailModal;


import { useState } from "react";
import axios from "axios";

function EmailModal({ event, onClose }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) return alert("Enter email");
    setLoading(true);
    try {
    //   await axios.post("http://localhost:5009/api/tickets", {
         await axios.post("https://eventsydneybackend2.onrender.com/api/tickets", {
        email,
        eventId: event._id,
        consent,
      });
      window.open(event.eventUrl, "_blank");
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}
    >
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal card */}
      <div
        className="
          relative z-10 w-full sm:max-w-md
          bg-white
          rounded-t-3xl sm:rounded-2xl
          shadow-2xl
          overflow-hidden
          animate-slide-up
        "
      >
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500" />

        {/* Drag handle (mobile) */}
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="w-10 h-1.5 rounded-full bg-gray-200" />
        </div>

        <div className="px-6 pt-5 pb-7 sm:px-8 sm:pt-7 sm:pb-8">
          {/* Header */}
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-1">
              Almost there
            </p>
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">
              Claim your spot
            </h2>
            {event?.name && (
              <p className="text-sm text-gray-500 mt-1 truncate">
                {event.name}
              </p>
            )}
          </div>

          {/* Email field */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="
                w-full px-4 py-3 text-sm
                border border-gray-200 rounded-xl
                bg-gray-50
                text-gray-900 placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent focus:bg-white
                transition-all duration-200
              "
            />
          </div>

          {/* Consent checkbox */}
          <label className="flex items-start gap-3 mb-6 cursor-pointer group">
            <div className="relative mt-0.5 flex-shrink-0">
              <input
                type="checkbox"
                checked={consent}
                onChange={() => setConsent(!consent)}
                className="sr-only"
              />
              <div
                className={`
                  w-5 h-5 rounded-md border-2 flex items-center justify-center
                  transition-all duration-200
                  ${consent
                    ? "bg-violet-500 border-violet-500"
                    : "bg-white border-gray-300 group-hover:border-violet-400"
                  }
                `}
              >
                {consent && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-sm text-gray-600 leading-relaxed">
              I agree to receive event updates and announcements
            </span>
          </label>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="
                flex-1 py-3 px-6 rounded-xl
                bg-gradient-to-r from-violet-500 to-fuchsia-500
                text-white text-sm font-semibold
                shadow-lg shadow-violet-200
                hover:shadow-violet-300 hover:scale-[1.02]
                active:scale-[0.98]
                disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100
                transition-all duration-200
                flex items-center justify-center gap-2
              "
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Processing…
                </>
              ) : (
                <>
                  Continue
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="
                flex-1 sm:flex-none sm:w-auto py-3 px-6 rounded-xl
                bg-gray-100 text-gray-600 text-sm font-semibold
                hover:bg-gray-200 active:scale-[0.98]
                transition-all duration-200
              "
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* Slide-up animation */}
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(0);   opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
      `}</style>
    </div>
  );
}

export default EmailModal;