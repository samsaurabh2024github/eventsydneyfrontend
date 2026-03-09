// import { useState } from "react";
// import EmailModal from "./EmailModal";

// function EventCard({event}){

//   const [showModal,setShowModal] = useState(false);

//   return(

//     <div style={{
//       border:"1px solid #ddd",
//       padding:"20px",
//       borderRadius:"10px"
//     }}>

//       <h3>{event.title}</h3>

//       <p>{event.city}</p>

//       <p>{event.eventUrl}</p>

//       <button onClick={()=>setShowModal(true)}>
//         GET TICKETS
//       </button>

//       {showModal && (
//         <EmailModal
//           event={event}
//           onClose={()=>setShowModal(false)}
//         />
//       )}

//     </div>

//   )

// }

// export default EventCard;

import { useState } from "react";
import EmailModal from "./EmailModal";

function EventCard({ event }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">

        {/* Event image / placeholder banner */}
        <div className="relative h-40 sm:h-48 bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-400 overflow-hidden">
          {event.imageUrl ? (
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <svg
                className="w-24 h-24 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Category badge */}
          {event.category && (
            <span className="absolute top-3 left-3 text-xs font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/30">
              {event.category}
            </span>
          )}

          {/* Date badge */}
          {event.date && (
            <div className="absolute top-3 right-3 flex flex-col items-center bg-white rounded-xl px-2.5 py-1.5 shadow-md min-w-[44px]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-violet-500 leading-none">
                {new Date(event.date).toLocaleString("default", { month: "short" })}
              </span>
              <span className="text-lg font-black text-gray-900 leading-tight">
                {new Date(event.date).getDate()}
              </span>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="p-4 sm:p-5">

          {/* Title */}
          <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug line-clamp-2 mb-2 group-hover:text-violet-600 transition-colors duration-200">
            {event.title}
          </h3>

          {/* Meta info */}
          <div className="flex flex-col gap-1.5 mb-4">

            {/* City */}
            {event.city && (
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <svg
                  className="w-3.5 h-3.5 text-violet-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="truncate">{event.city}</span>
              </div>
            )}

            {/* Event URL */}
            {event.eventUrl && (
              <div className="flex items-center gap-1.5 text-sm text-gray-400">
                <svg
                  className="w-3.5 h-3.5 text-violet-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>

                <a
                  href={event.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate hover:text-violet-500 transition-colors duration-150"
                  onClick={(e) => e.stopPropagation()}
                >
                  {event.eventUrl.replace(/^https?:\/\//, "")}
                </a>
              </div>
            )}

          </div>

          {/* CTA button */}
          <button
            onClick={() => setShowModal(true)}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-semibold tracking-wide shadow-md shadow-violet-100 hover:shadow-lg hover:shadow-violet-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
              />
            </svg>
            Get Tickets
          </button>

        </div>
      </div>

      {showModal && (
        <EmailModal
          event={event}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default EventCard;