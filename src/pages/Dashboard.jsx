// import { useEffect, useState } from "react";
// import axios from "axios";
// import { auth } from "../firebase";
// import { useNavigate } from "react-router-dom";

// function Dashboard(){

//   const navigate = useNavigate();

//   const [events,setEvents] = useState([]);
//   const [search,setSearch] = useState("");
//   const [authChecked,setAuthChecked] = useState(false);

//   // AUTH CHECK
//   useEffect(()=>{

//     const unsubscribe = auth.onAuthStateChanged((user)=>{

//       if(!user){
//         navigate("/");
//       }

//       setAuthChecked(true);

//     });

//     return ()=>unsubscribe();

//   },[navigate]);

//   // FETCH EVENTS
//   useEffect(()=>{

//     axios.get("http://localhost:5009/api/events")
//     .then(res=>setEvents(res.data))
//     .catch(err=>console.log(err));

//   },[]);

//   // IMPORT EVENT
//   const handleImport = async (id)=>{

//     await axios.post(`http://localhost:5009/api/import/${id}`);

//     alert("Event imported");

//     const res = await axios.get("http://localhost:5009/api/events");
//     setEvents(res.data);

//   }

//   const filteredEvents = events.filter(e =>
//     e.title.toLowerCase().includes(search.toLowerCase())
//   );

//   // WAIT UNTIL AUTH CHECK FINISHES
//   if(!authChecked){
//     return <h2 style={{padding:"40px"}}>Loading...</h2>
//   }

//   return(

//     <div style={{padding:"40px"}}>

//       <h2>Admin Dashboard</h2>

//       <input
//         placeholder="Search events"
//         value={search}
//         onChange={(e)=>setSearch(e.target.value)}
//         style={{marginBottom:"20px"}}
//       />

//       <table border="1" cellPadding="10">

//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>City</th>
//             <th>Status</th>
//             <th>Source</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>

//           {filteredEvents.map(event => (

//             <tr key={event._id}>

//               <td>{event.title}</td>
//               <td>{event.city}</td>

//               <td>
//                 {event.imported ? "imported" : "new"}
//               </td>

//               <td>{event.source}</td>

//               <td>
//                 {!event.imported && (
//                   <button onClick={()=>handleImport(event._id)}>
//                     Import
//                   </button>
//                 )}
//               </td>

//             </tr>

//           ))}

//         </tbody>

//       </table>

//     </div>

//   )

// }

// export default Dashboard;



import { useEffect, useState } from "react";
import axios from "axios";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [authChecked, setAuthChecked] = useState(false);
  const [importing, setImporting] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) navigate("/");
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    axios
    //   .get("http://localhost:5009/api/events")
      .get("https://eventsydneybackend2.onrender.com/api/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleImport = async (id) => {
    setImporting(id);
    try {
    //   await axios.post(`http://localhost:5009/api/import/${id}`);
      await axios.post(`https://eventsydneybackend2.onrender.com/api/import/${id}`);
    //   const res = await axios.get("http://localhost:5009/api/events");
      const res = await axios.get("https://eventsydneybackend2.onrender.com/api/events");
      setEvents(res.data);
      showToast("Event imported successfully");
    } catch {
      showToast("Import failed — try again");
    } finally {
      setImporting(null);
    }
  };

  const filtered = events.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  const importedCount = events.filter((e) => e.imported).length;
  const newCount = events.filter((e) => !e.imported).length;

  // Loading screen
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-gray-400 text-sm font-medium">Verifying access…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">

      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-gray-800 border border-gray-700 text-white text-sm px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />
          {toast}
        </div>
      )}

      {/* Sidebar + main layout */}
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-60 bg-gray-900 border-r border-gray-800 px-5 py-8">
          <div className="flex items-center gap-2.5 mb-10">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="font-black text-white text-base tracking-tight">EventAdmin</span>
          </div>

          <nav className="flex flex-col gap-1">
            {[
              { label: "Dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", active: true },
              { label: "Events", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", active: false },
              { label: "Settings", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z", active: false },
            ].map((item) => (
              <button key={item.label}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                  item.active
                    ? "bg-violet-500/15 text-violet-400"
                    : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"
                }`}
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-800">
            <button
              onClick={() => auth.signOut().then(() => navigate("/"))}
              className="flex items-center gap-2.5 text-sm text-gray-500 hover:text-red-400 transition-colors duration-150 w-full px-3 py-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8 overflow-x-auto">

          {/* Page header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-black text-white mb-1">Dashboard</h1>
            <p className="text-gray-500 text-sm">Manage and import events from all sources.</p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8">
            {[
              { label: "Total Events", value: events.length, color: "from-violet-500 to-fuchsia-500" },
              { label: "Imported", value: importedCount, color: "from-emerald-500 to-teal-500" },
              { label: "Pending", value: newCount, color: "from-amber-500 to-orange-500" },
            ].map((stat) => (
              <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 sm:p-5">
                <div className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Table card */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">

            {/* Table toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-800">
              <h2 className="text-sm font-bold text-white">All Events</h2>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search events…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-60 pl-9 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    {["Title", "City", "Status", "Source", "Action"].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-16 text-gray-600 text-sm">
                        No events match your search.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((event) => (
                      <tr key={event._id} className="hover:bg-gray-800/40 transition-colors duration-100">
                        <td className="px-5 py-3.5 font-medium text-gray-200 max-w-[200px] truncate">
                          {event.title}
                        </td>
                        <td className="px-5 py-3.5 text-gray-400">{event.city}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                            event.imported
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-amber-500/10 text-amber-400"
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${event.imported ? "bg-emerald-400" : "bg-amber-400"}`} />
                            {event.imported ? "Imported" : "New"}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-gray-500 text-xs font-mono">{event.source}</td>
                        <td className="px-5 py-3.5">
                          {!event.imported ? (
                            <button
                              onClick={() => handleImport(event._id)}
                              disabled={importing === event._id}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-400 text-xs font-semibold hover:bg-violet-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
                            >
                              {importing === event._id ? (
                                <>
                                  <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                  </svg>
                                  Importing…
                                </>
                              ) : (
                                <>
                                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                  </svg>
                                  Import
                                </>
                              )}
                            </button>
                          ) : (
                            <span className="text-gray-600 text-xs">—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            {filtered.length > 0 && (
              <div className="px-5 py-3 border-t border-gray-800 text-xs text-gray-600">
                Showing {filtered.length} of {events.length} events
              </div>
            )}
          </div>
        </main>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.25s ease both; }
      `}</style>
    </div>
  );
}

export default Dashboard;