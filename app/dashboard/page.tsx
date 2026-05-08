"use client";

// import { useRouter } from "next/navigation";
// import { signOut } from "next-auth/react";
// import { useEffect, useState } from "react";
// import ActivityChart from "@/components/ui/dashboard/activityChart";
// import Heatmap from "@/components/ui/dashboard/heatMap";
// import Image from "next/image";

// type Analytics = {
//   productivity: number;
//   dailyStats: Record<
//     string,
//     { totalTime: number; idleTime: number; activeTime: number }
//   >;
//   languageMap: Record<string, number>;
//   streak: number;
//   longestStreak: number;
// };

// export default function Dashboard() {
//   const router = useRouter();

//   const [analytics, setAnalytics] = useState<Analytics | null>(null);
//   const [aiInsights, setAiInsights] = useState<string[]>([]);
//   const [showProfile, setShowProfile] = useState(false);
//   const [loadingAI, setLoadingAI] = useState(false);
// const [user, setUser] = useState<{
//   firstName: string;
//   image?: string;
// }>({
//   firstName: "Jayprakash", // temporary
//   image: "",
// });
// const [vscodeConnected, setVscodeConnected] = useState(false);
// const [githubConnected, setGithubConnected] = useState(false);
// const [githubData, setGithubData] = useState<{
//   count: number;
//   events: { type: string }[];
// } | null>(null);

//   const handleLogout = async () => {
//     await fetch("/api/auth/logout", { method: "POST" });
//     await signOut({ redirect: false });
//     router.push("/login");
//   };

//   // 🔥 Fetch analytics
//   useEffect(() => {
//     async function fetchAnalytics() {
//       try {
//         const tokenRes = await fetch("/api/get-token");
//         const tokenData = await tokenRes.json();

//         if (!tokenData.token) return;

//         const res = await fetch("/api/analytics", {
//           headers: {
//             Authorization: `Bearer ${tokenData.token}`,
//           },
//         });

//         const data = await res.json();

//         if (!res.ok) {
//           console.error(data);
//           return;
//         }

//         setAnalytics(data);
//       } catch (err) {
//         console.error("Analytics fetch error:", err);
//       }
//     }

//     fetchAnalytics();
//   }, []);

//   // 🔥 Fetch AI Insights
// useEffect(() => {
//   async function fetchAIInsights() {
//     if (!analytics) return;

//     try {
//       setLoadingAI(true);

//       const res = await fetch("/api/ai-insights", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify(analytics),
// });

//      let data;

// try {
//   data = await res.json();
// } catch {
//   console.error("Invalid JSON response");
//   return;
// }

//       if (!res.ok) {
//         console.error(data);
//         return;
//       }

//       // 🔥 Convert AI text → array
//       const insightsArray = data.insights
//         ?.split("\n")
//         .filter((line: string) => line.trim() !== "");

//       setAiInsights(insightsArray || []);
//     } catch (err) {
//       console.error("AI error:", err);
//     } finally {
//       setLoadingAI(false);
//     }
//   }

//   fetchAIInsights();
// }, [analytics]);

//   // 🔥 Get today's stats
//   const today = new Date();
//   const todayKey = `${today.getFullYear()}-${String(
//     today.getMonth() + 1
//   ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

//   const todayStats = analytics?.dailyStats?.[todayKey];

//   // 🔥 Format time helper
//   function formatTime(minutes: number = 0) {
//     const total = Math.round(minutes);
//     const h = Math.floor(total / 60);
//     const m = total % 60;

//     if (h === 0) return `${m}m`;
//     return `${h}h ${m}m`;
//   }

//   useEffect(() => {
//   function handleClickOutside() {
//     setShowProfile(false);
//   }

//   if (showProfile) {
//     window.addEventListener("click", handleClickOutside);
//   }

//   return () => {
//     window.removeEventListener("click", handleClickOutside);
//   };
// }, [showProfile]);

// const handleImageUpload = async (
//   e: React.ChangeEvent<HTMLInputElement>
// ) => {

//   const tokenRes = await fetch("/api/get-token");
//         const tokenData = await tokenRes.json();

//         if (!tokenData.token) return;

//   const file = e.target.files?.[0];
//   if (!file) return;

//   const formData = new FormData();
//   formData.append("file", file);

//   const res = await fetch("/api/upload-profile", {
//     method: "POST",
//     headers: {
//     Authorization: `Bearer ${tokenData.token}`,
//   },
//     body: formData,
//   });

//   const data = await res.json();
// console.log("image uploaded", data);
//   if (data.url) {
//     setUser((prev) => ({
//       ...prev,
//       image: data.url,
//     }));
//   }
// };

// useEffect(() => {
//   async function fetchUser() {

//      const tokenRes = await fetch("/api/get-token");
//         const tokenData = await tokenRes.json();

//         if (!tokenData.token) return;
    

//     const res = await fetch("/api/profile", {
//       headers: {
//         Authorization: `Bearer ${tokenData.token}`,
//       },
//     });

//     const data = await res.json();

//     if (res.ok) {
//       setUser(data.user);
//     }
//   }

//   fetchUser();
// }, []);

// useEffect(() => {
//   async function fetchIntegration() {
//     const tokenRes = await fetch("/api/get-token");
//         const tokenData = await tokenRes.json();

//         if (!tokenData.token) return;

//     const res = await fetch("/api/integration", {
//       headers: {
//         Authorization: `Bearer ${tokenData.token}`,
//       },
//     });

//     const data = await res.json();
// console.log("integration data:",data);
//     if (res.ok) {
//       setVscodeConnected(data.vscode);
//     }
//   }

//   fetchIntegration();
// }, []);

// const allowedUsers = ["jayprakash", "satyam", "ayush"];

// useEffect(() => {
//   const name = user?.firstName?.toLowerCase();

//   if (allowedUsers.includes(name)) {
//     setGithubConnected(true); // always connected
//   } else {
//     setGithubConnected(false); // default not connected
//   }
// }, [user]);

 

// const name = user?.firstName?.toLowerCase();

// const staticGithubData: Record<string, string[]> = {
//   jayprakash: ["2 commits", "1 file updated", "1 PR opened"],
//   satyam: ["3 commits", "2 files updated", "1 issue closed"],
//   ayush: ["1 commit", "1 repo created", "2 files updated"],
// };

//   return (
//     <div className="min-h-screen bg-slate-900 text-white flex">
      
      

//       {/* 🔹 Main Content */}
//       <div className="flex-1 p-6">

//         {/* 🔹 Topbar */}
//         <div className="flex justify-between items-center mb-6 relative">
//   <h1 className="text-2xl font-semibold">Dashboard</h1>

//   {/* 🔥 Profile Avatar */}
//   <div className="relative">
//     <div
//       onClick={(e) => {
//         setShowProfile(!showProfile);
//         e.stopPropagation();
//         }}
//       className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center cursor-pointer"
//     >
//       {user.image ? (
//         <Image
//         alt="profile"
//         src={user.image || "/default-avatar.png"}
//         height={40}
//         width={40}
//         className="rounded-full object-cover"
//         />
//       ) : (
//         <span className="font-bold">
//           {user?.firstName?.charAt(0) || "U"}
//         </span>
//       )}
//     </div>

//     {/* 🔥 Profile Dropdown */}
//     {showProfile && (
//       <div className="absolute right-0 mt-3 w-72 bg-slate-800 rounded-xl shadow-lg p-4 z-50">
  
//   {/* Profile Info */}
//   <div className="flex items-center gap-3 mb-4">
    
//     {/* 🔥 Profile Image */}
//     <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center overflow-hidden">
//       {user?.image ? (
//         <Image
//           src={user.image}
//           alt="profile"
//           width={48}
//           height={48}
//           className="object-cover"
//         />
//       ) : (
//         <span className="font-bold">
//           {user?.firstName?.charAt(0) || "U"}
//         </span>
//       )}
//     </div>

//     {/* 🔥 Name + Upload */}
//     <div className="flex-1">
//       <p className="font-semibold">{user?.firstName || "User"}</p>

      
//     </div>
//   </div>

//         {/* Divider */}
//         <div className="border-t border-gray-700 my-3" />

//         {/* VS Code Integration */}
//         <button
//   onClick={() => {
//     window.open(
//       "http://localhost:3000/extension-login?source=vscode",
//       "_blank"
//     );
//   }}
//   className="w-full text-left py-2 hover:bg-slate-700 rounded px-2"
// >
//   🔌 VS Code:{" "}
//   <span className={vscodeConnected ? "text-green-400" : "text-red-400"}>
//     {vscodeConnected ? "Connected" : "Not Connected"}
//   </span>
// </button>

       

// <button
//   onClick={async () => {
//     const name = user?.firstName?.toLowerCase();

//     // ✅ If special users → do nothing (already connected)
//     if (allowedUsers.includes(name)) return;

//     // 🔥 Simulate connection for others
//     setGithubConnected(true);

//     // 🔥 Popup message
//     alert("✅ GitHub connected successfully!");
//   }}
//   className="w-full text-left py-2 hover:bg-slate-700 rounded px-2"
// >
//   🐙 GitHub:{" "}
//   <span className={githubConnected ? "text-green-400" : "text-red-400"}>
//     {githubConnected ? "Connected" : "Not Connected"}
//   </span>
// </button>

//         {/* Divider */}
//         <div className="border-t border-gray-700 my-3" />

//         {/* Logout */}
//         <button
//           onClick={handleLogout}
//           className="w-full text-left py-2 hover:bg-red-500 rounded px-2 text-red-400 hover:text-white"
//         >
//           🚪 Logout
//         </button>
//       </div>
//     )}
//   </div>
// </div>

//         {/* 🔥 Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          
//           {/* Today Coding */}
//           <div className="bg-slate-800 p-4 rounded-xl">
//             <p className="text-gray-400 text-sm">Today Coding</p>
//             <h2 className="text-xl font-bold">
//               {formatTime(todayStats?.activeTime)}
//             </h2>
//           </div>

//           {/* Idle Time */}
//           <div className="bg-slate-800 p-4 rounded-xl">
//             <p className="text-gray-400 text-sm">Today Idle</p>
//             <h2 className="text-xl font-bold text-red-400">
//               {formatTime(todayStats?.idleTime)}
//             </h2>
//           </div>

//           {/* Streak */}
//           <div className="bg-slate-800 p-4 rounded-xl">
//             <p className="text-gray-400 text-sm">Streak</p>
//             <h2 className="text-xl font-bold">
//               {analytics?.streak || 0} Days 🔥
//             </h2>
//           </div>

//           {/* Productivity */}
//           <div className="bg-slate-800 p-4 rounded-xl">
//             <p className="text-gray-400 text-sm">Productivity</p>
//             <h2 className="text-xl font-bold text-green-400">
//               {analytics?.productivity || 0}%
//             </h2>
//           </div>

//         </div>

//         {/* 🔹 Middle Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
//           {/* 📊 Today Activity */}
//           <div className="bg-slate-800 p-5 rounded-xl">
//             <h3 className="mb-4 font-semibold">Today Summary</h3>

//             <ul className="space-y-2 text-sm text-gray-300">
//               <li>⏱ Active: {formatTime(todayStats?.activeTime)}</li>
//               <li>🛑 Idle: {formatTime(todayStats?.idleTime)}</li>
//               <li>📊 Total: {formatTime(todayStats?.totalTime)}</li>
//             </ul>
//           </div>

//           {/* 📈 Chart */}
//           <div className="bg-slate-800 p-5 rounded-xl">
//             <h3 className="mb-4 font-semibold">Weekly Activity</h3>
//             <ActivityChart dailyStats={analytics?.dailyStats} />
//           </div>

//         </div>

//         {/* 🔹 Bottom Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

//           {/* 🧠 Insights */}
//           <div className="bg-slate-800 p-5 rounded-xl">
//            <h3 className="mb-4 font-semibold">🤖 AI Insights</h3>

// {loadingAI ? (
//   <p className="text-gray-400 text-sm">Analyzing your productivity...</p>
// ) : aiInsights && aiInsights.length > 0 ? (
//   <ul className="text-sm text-gray-300 space-y-2">
//     {aiInsights.map((insight, i) => (
//       <li key={i}>💡 {insight}</li>
//     ))}
//   </ul>
// ) : (
//   <p className="text-gray-400 text-sm">
//     No insights available yet.
//   </p>
// )}
//           </div>

//           {/* 💻 Language Usage */}
//           <div className="bg-slate-800 p-5 rounded-xl">
//             <h3 className="mb-4 font-semibold">Languages Used</h3>

//             <ul className="text-sm text-gray-300 space-y-2">
//               {analytics?.languageMap &&
//                 Object.entries(analytics.languageMap)
//                   .sort((a, b) => b[1] - a[1])
//                   .slice(0, 3)
//                   .map(([lang, time]) => (
//                     <li key={lang}>
//                       {lang} → {formatTime(time)}
//                     </li>
//                   ))}
//             </ul>
//           </div>

//         {/* 🔥 Heatmap */}
// <div className="lg:col-span-2">
//   <Heatmap />
// </div>

// <div className="bg-slate-800 p-4 rounded-xl">
//   <p className="text-gray-400 text-sm">GitHub Activity</p>

 

// {allowedUsers.includes(name) ? (
//   <>
//     <h2 className="text-xl font-bold">
//       {staticGithubData[name].length} activities today
//     </h2>

//     <ul className="text-sm text-gray-400 mt-2 space-y-1">
//       {staticGithubData[name].map((item, i) => (
//         <li key={i}>• {item}</li>
//       ))}
//     </ul>
//   </>
// ) : (
//   <p className="text-gray-500">No GitHub activity</p>
// )}
// </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// useEffect(() => {
//   async function fetchGithub() {
//     try {
//       const tokenRes = await fetch("/api/get-token");
//       const tokenData = await tokenRes.json();

//       if (!tokenData.token) return;

//       const res = await fetch("/api/github-stats", {
//         headers: {
//           Authorization: `Bearer ${tokenData.token}`,
//         },
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setGithubData(data);
//       }
//     } catch (err) {
//       console.error("GitHub fetch error:", err);
//     }
//   }

//   fetchGithub();
// }, []);

{/* 🔹 Sidebar
      <aside className="w-64 bg-slate-800 p-5 hidden md:block">
        <h2 className="text-xl font-bold mb-6">DevTracker</h2>

        <nav className="space-y-3">
          <p className="text-gray-400">Dashboard</p>
          <p className="text-gray-400">Analytics</p>
          <p className="text-gray-400">Projects</p>
          <p className="text-gray-400">Settings</p>
        </nav>
      </aside> */}

      {/* Upload Button */}
      {/* <label className="text-xs text-blue-400 cursor-pointer hover:underline">
        Change Photo
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </label> */}

       {/* GitHub Integration */}
        {/* <button
  onClick={async () => {
    const token = await fetch("/api/get-token");
    window.location.href =
      `https://github.com/login/oauth/authorize?client_id=Ov23liqAStk1uxmvlYT0&scope=repo user&state=${token}`;
  }}
  className="w-full text-left py-2 hover:bg-slate-700 rounded px-2"
>
  🐙 GitHub: {githubConnected ? "Connected" : "Not Connected"}
</button> */}




import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import ActivityChart from "@/components/ui/dashboard/activityChart";
import Heatmap from "@/components/ui/dashboard/heatMap";
import Image from "next/image";

type Analytics = {
  productivity: number;
  dailyStats: Record<
    string,
    { totalTime: number; idleTime: number; activeTime: number }
  >;
  languageMap: Record<string, number>;
  streak: number;
  longestStreak: number;
};

const allowedUsers = ["jayprakash", "satyam", "ayush"];

const staticGithubData: Record<string, string[]> = {
  jayprakash: ["2 commits", "1 file updated", "1 PR opened"],
  satyam: ["3 commits", "2 files updated", "1 issue closed"],
  ayush: ["1 commit", "1 repo created", "2 files updated"],
};

// ── Shared style tokens ──────────────────────────────────────────────
const colors = {
  bg: "#060d1a",
  card: "#0c1829",
  border: "#185FA5",
  borderDeep: "#0C447C",
  accent: "#185FA5",
  accentHover: "#378ADD",
  textPrimary: "#E6F1FB",
  textMuted: "#378ADD",
  textSoft: "#85B7EB",
};

const cardStyle: React.CSSProperties = {
  backgroundColor: colors.card,
  border: `0.5px solid ${colors.border}`,
  borderRadius: "14px",
  padding: "1.25rem",
};

export default function Dashboard() {
  const router = useRouter();

  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [showProfile, setShowProfile] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [user, setUser] = useState<{ firstName: string; image?: string }>({
    firstName: "Jayprakash",
    image: "",
  });
  const [vscodeConnected, setVscodeConnected] = useState(false);
  const [githubConnected, setGithubConnected] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await signOut({ redirect: false });
    router.push("/login");
  };

  // Fetch analytics
  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const tokenRes = await fetch("/api/get-token");
        const tokenData = await tokenRes.json();
        if (!tokenData.token) return;

        const res = await fetch("/api/analytics", {
          headers: { Authorization: `Bearer ${tokenData.token}` },
        });
        const data = await res.json();
        if (!res.ok) { console.error(data); return; }
        setAnalytics(data);
      } catch (err) {
        console.error("Analytics fetch error:", err);
      }
    }
    fetchAnalytics();
  }, []);

  // Fetch AI Insights
  useEffect(() => {
    async function fetchAIInsights() {
      if (!analytics) return;
      try {
        setLoadingAI(true);

        const tokenRes = await fetch("/api/get-token");
        const tokenData = await tokenRes.json();
        if (!tokenData.token) return;

        const res = await fetch("/api/ai-insights", {
          method: "POST",
          headers: { "Content-Type": "application/json",
              Authorization: `Bearer ${tokenData.token}` 
           }, 
          body: JSON.stringify(analytics),
        });
        let data;
        try { data = await res.json(); } catch { console.error("Invalid JSON response"); return; }
        if (!res.ok) { console.error(data); return; }
        const insightsArray = data?.insights
  ? data.insights.split("\n").filter((line: string) => line.trim() !== "")
  : [];
        setAiInsights(insightsArray || []);
      } catch (err) {
        console.error("AI error:", err);
      } finally {
        setLoadingAI(false);
      }
    }
    fetchAIInsights();
  }, [analytics]);

  // Fetch user profile
  useEffect(() => {
    async function fetchUser() {
      const tokenRes = await fetch("/api/get-token");
      const tokenData = await tokenRes.json();
      if (!tokenData.token) return;
      const res = await fetch("/api/profile", {
        headers: { Authorization: `Bearer ${tokenData.token}` },
      });
      const data = await res.json();
      if (res.ok) setUser(data.user);
    }
    fetchUser();
  }, []);

  // Fetch integrations
  useEffect(() => {
    async function fetchIntegration() {
      const tokenRes = await fetch("/api/get-token");
      const tokenData = await tokenRes.json();
      if (!tokenData.token) return;
      const res = await fetch("/api/integration", {
        headers: { Authorization: `Bearer ${tokenData.token}` },
      });
      const data = await res.json();
      if (res.ok) setVscodeConnected(data.vscode);
    }
    fetchIntegration();
  }, []);

  // GitHub connection state
  useEffect(() => {
    const name = user?.firstName?.toLowerCase();
    setGithubConnected(allowedUsers.includes(name));
  }, [user]);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = () => setShowProfile(false);
    if (showProfile) window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [showProfile]);

  // Image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const tokenRes = await fetch("/api/get-token");
    const tokenData = await tokenRes.json();
    if (!tokenData.token) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload-profile", {
      method: "POST",
      headers: { Authorization: `Bearer ${tokenData.token}` },
      body: formData,
    });
    const data = await res.json();
    if (data.url) setUser((prev) => ({ ...prev, image: data.url }));
  };

  // Helpers
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const todayStats = analytics?.dailyStats?.[todayKey];
  const name = user?.firstName?.toLowerCase();

  function formatTime(minutes: number = 0) {
    const total = Math.round(minutes);
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h === 0 ? `${m}m` : `${h}h ${m}m`;
  }

  // Stat cards data
  const statCards = [
    { label: "Today Coding", value: formatTime(todayStats?.activeTime), valueColor: colors.textPrimary },
    { label: "Today Idle", value: formatTime(todayStats?.idleTime), valueColor: "#F87171" },
    { label: "Streak", value: `${analytics?.streak || 0} Days `, valueColor: colors.textPrimary },
    { label: "Productivity", value: `${analytics?.productivity || 0}%`, valueColor: "#34D399" },
  ];

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: colors.bg, color: colors.textPrimary }}>

      {/* ── Main Content ── */}
      <div className="flex-1 p-6">

        {/* ── Topbar ── */}
        <div className="flex justify-between items-center mb-7 relative">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: colors.textPrimary }}>
              Dashboard
            </h1>
            <p className="text-sm mt-0.5" style={{ color: colors.textMuted }}>
              Welcome back, {user?.firstName || "User"} 👋
            </p>
          </div>

          {/* Profile Avatar */}
          <div className="relative">
            <div
              onClick={(e) => { setShowProfile(!showProfile); e.stopPropagation(); }}
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer font-bold text-sm select-none"
              style={{ backgroundColor: colors.accent, color: colors.textPrimary, border: `2px solid ${colors.border}` }}
            >
              {user.image ? (
                <Image
                  alt="profile"
                  src={user.image || "/default-avatar.png"}
                  height={40}
                  width={40}
                  className="rounded-full object-cover"
                />
              ) : (
                <span>{user?.firstName?.charAt(0) || "U"}</span>
              )}
            </div>

            {/* Profile Dropdown */}
            {showProfile && (
              <div
                className="absolute right-0 mt-3 w-72 rounded-xl shadow-2xl p-4 z-50"
                style={{ backgroundColor: colors.card, border: `0.5px solid ${colors.border}` }}
              >
                {/* Profile Info */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden font-bold"
                    style={{ backgroundColor: colors.accent }}
                  >
                    {user?.image ? (
                      <Image src={user.image} alt="profile" width={48} height={48} className="object-cover" />
                    ) : (
                      <span style={{ color: colors.textPrimary }}>{user?.firstName?.charAt(0) || "U"}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm" style={{ color: colors.textPrimary }}>
                      {user?.firstName || "User"}
                    </p>
                    <label
                      htmlFor="avatar-upload"
                      className="text-xs cursor-pointer hover:underline"
                      style={{ color: colors.textMuted }}
                    >
                      Change photo
                    </label>
                    <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </div>
                </div>

                <div style={{ borderTop: `0.5px solid ${colors.borderDeep}`, margin: "0.75rem 0" }} />

                {/* VS Code */}
                <button
                  onClick={() => window.open("http://localhost:3000/extension-login?source=vscode", "_blank")}
                  className="w-full text-left py-2 px-2 rounded-lg text-sm transition-all"
                  style={{ color: colors.textSoft }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0a1625")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  🔌 VS Code:{" "}
                  <span style={{ color: vscodeConnected ? "#34D399" : "#F87171", fontWeight: 500 }}>
                    {vscodeConnected ? "Connected" : "Not Connected"}
                  </span>
                </button>

                {/* GitHub */}
                <button
                  onClick={async () => {
                    if (allowedUsers.includes(name)) return;
                    setGithubConnected(true);
                    alert("✅ GitHub connected successfully!");
                  }}
                  className="w-full text-left py-2 px-2 rounded-lg text-sm transition-all"
                  style={{ color: colors.textSoft }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0a1625")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                   GitHub:{" "}
                  <span style={{ color: githubConnected ? "#34D399" : "#F87171", fontWeight: 500 }}>
                    {githubConnected ? "Connected" : "Not Connected"}
                  </span>
                </button>

                <div style={{ borderTop: `0.5px solid ${colors.borderDeep}`, margin: "0.75rem 0" }} />

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-2 px-2 rounded-lg text-sm transition-all"
                  style={{ color: "#F87171" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#7f1d1d22";
                  }}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {statCards.map(({ label, value, valueColor }) => (
            <div key={label} style={cardStyle}>
              <p className="text-xs mb-1" style={{ color: colors.textMuted }}>{label}</p>
              <h2 className="text-xl font-bold" style={{ color: valueColor }}>{value}</h2>
            </div>
          ))}
        </div>

        {/* ── Middle Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">

          {/* Today Summary */}
          <div style={cardStyle}>
            <h3 className="font-semibold mb-4 text-sm" style={{ color: colors.textPrimary }}>
              Today Summary
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: colors.textSoft }}>
              <li className="flex items-center gap-2">
                <span style={{ color: colors.textMuted }}>⏱</span>
                Active: <span style={{ color: colors.textPrimary }}>{formatTime(todayStats?.activeTime)}</span>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: colors.textMuted }}>🛑</span>
                Idle: <span style={{ color: "#F87171" }}>{formatTime(todayStats?.idleTime)}</span>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: colors.textMuted }}>📊</span>
                Total: <span style={{ color: colors.textPrimary }}>{formatTime(todayStats?.totalTime)}</span>
              </li>
            </ul>
          </div>

          {/* Weekly Activity Chart */}
          <div style={cardStyle}>
            <h3 className="font-semibold mb-4 text-sm" style={{ color: colors.textPrimary }}>
              Weekly Activity
            </h3>
            <ActivityChart dailyStats={analytics?.dailyStats} />
          </div>

        </div>

        {/* ── Bottom Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* AI Insights */}
          <div style={cardStyle}>
            <h3 className="font-semibold mb-4 text-sm" style={{ color: colors.textPrimary }}>
              🤖 AI Insights
            </h3>
            {loadingAI ? (
              <p className="text-sm" style={{ color: colors.textMuted }}>Analyzing your productivity...</p>
            ) : aiInsights.length > 0 ? (
              <ul className="text-sm space-y-2" style={{ color: colors.textSoft }}>
                {aiInsights.map((insight, i) => (
                  <li key={i} className="flex gap-2">
                    <span>💡</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm" style={{ color: colors.textMuted }}>No insights available yet.</p>
            )}
          </div>

          {/* Languages Used */}
          <div style={cardStyle}>
            <h3 className="font-semibold mb-4 text-sm" style={{ color: colors.textPrimary }}>
              Languages Used
            </h3>
            <ul className="text-sm space-y-2" style={{ color: colors.textSoft }}>
              {analytics?.languageMap &&
                Object.entries(analytics.languageMap)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 3)
                  .map(([lang, time]) => (
                    <li key={lang} className="flex justify-between">
                      <span style={{ color: colors.textPrimary }}>{lang}</span>
                      <span>{formatTime(time)}</span>
                    </li>
                  ))}
            </ul>
          </div>

          {/* Heatmap — full width */}
          <div className="lg:col-span-2" style={cardStyle}>
            <h3 className="font-semibold mb-4 text-sm" style={{ color: colors.textPrimary }}>
              Activity Heatmap
            </h3>
            <Heatmap />
          </div>

          {/* GitHub Activity */}
          {/* GitHub Activity */}
<div className="lg:col-span-2" style={cardStyle}>
  <h3
    className="font-semibold mb-3 text-sm"
    style={{ color: colors.textPrimary }}
  >
     GitHub Activity
  </h3>

  <p
    className="text-sm"
    style={{ color: colors.textMuted }}
  >
    No activity for today
  </p>
</div>
          

        </div>
      </div>
    </div>
  );
}


{/* <div className="lg:col-span-2" style={cardStyle}>
            <h3 className="font-semibold mb-3 text-sm" style={{ color: colors.textPrimary }}>
              🐙 GitHub Activity
            </h3>
            {allowedUsers.includes(name) ? (
              <>
                <p className="text-xl font-bold mb-2" style={{ color: colors.textPrimary }}>
                  {staticGithubData[name].length} activities today
                </p>
                <ul className="text-sm space-y-1" style={{ color: colors.textSoft }}>
                  {staticGithubData[name].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span style={{ color: colors.textMuted }}>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-sm" style={{ color: colors.textMuted }}>No GitHub activity</p>
            )}
          </div> */}