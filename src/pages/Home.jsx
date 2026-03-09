// import { useEffect, useState } from "react";
// import axios from "axios";
// import EventCard from "../components/EventCard";
// import Login from "../components/Login";

// function Home() {

//   const [events,setEvents] = useState([]);

//   useEffect(()=>{

//     axios.get("http://localhost:5009/api/events")
//     .then(res => setEvents(res.data))
//     .catch(err => console.log(err));

//   },[]);

//   return(

//     <div style={{padding:"40px"}}>

//       <h1>Sydney Events</h1>
//       <Login/>

//       <div style={{
//         display:"grid",
//         gridTemplateColumns:"repeat(3,1fr)",
//         gap:"20px"
//       }}>

//         {events.map(event => (
//           <EventCard key={event._id} event={event}/>
//         ))}

//       </div>

//     </div>

//   )

// }

// export default Home;


import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";
import Login from "../components/Login";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
    //   .get("http://localhost:5009/api/events")
      .get("https://eventsydneybackend2.onrender.com/api/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = events.filter((e) =>
    `${e.title} ${e.city}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 px-4 pt-14 pb-20 sm:px-8 sm:pt-16 sm:pb-24">

        {/* Decorative blobs */}
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-pink-400/20 blur-3xl" />

        {/* Login top-right */}
        <div className="absolute top-4 right-4 sm:top-5 sm:right-6">
          <Login />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-white/60 mb-3">
            Discover · Attend · Experience
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Sydney Events
          </h1>
          <p className="text-white/70 text-base sm:text-lg mb-8 max-w-md mx-auto">
            Find the best events happening around the city — concerts, markets, festivals & more.
          </p>

          {/* Search bar */}
          <div className="relative max-w-md mx-auto">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or city…"
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-sm text-gray-800 placeholder-gray-400 shadow-xl focus:outline-none focus:ring-2 focus:ring-violet-300 transition-all duration-200"
            />
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-16">

        {/* Results count pill */}
        {!loading && (
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 text-gray-500 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-violet-400 inline-block" />
              {filtered.length} {filtered.length === 1 ? "event" : "events"} found
            </span>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
                <div className="h-40 sm:h-48 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded-full w-3/4" />
                  <div className="h-3 bg-gray-100 rounded-full w-1/2" />
                  <div className="h-10 bg-gray-200 rounded-xl mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Event grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-violet-50 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-violet-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">No events found</h3>
            <p className="text-sm text-gray-400 max-w-xs">
              Try searching with a different name or city.
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-5 text-sm font-semibold text-violet-500 hover:text-violet-600 underline underline-offset-2 transition-colors"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;