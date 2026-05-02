// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { signIn } from "next-auth/react";

// export default function SignupPage() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await fetch("/api/auth/signup", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(form), // ✅ sending all fields
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.error || "Signup failed");
//       }

//       router.push("/login");
//     } catch (err: unknown) {
//       if (err instanceof Error) {
//         setError(err.message);
//       } else {
//         setError("Something went wrong");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-900">
//       <form
//         onSubmit={handleSignup}
//         className="bg-slate-800 p-6 rounded-2xl w-full max-w-sm shadow-lg"
//       >
//         <h2 className="text-xl font-semibold mb-4 text-white text-center">
//           Create Account
//         </h2>

//         {error && (
//           <p className="text-red-400 text-sm mb-3 text-center">{error}</p>
//         )}

//         {/* First Name */}
//         <input
//           type="text"
//           name="firstName"
//           placeholder="First Name"
//           className="w-full p-2 mb-3 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
//           value={form.firstName}
//           onChange={handleChange}
//           required
//         />

//         {/* Last Name */}
//         <input
//           type="text"
//           name="lastName"
//           placeholder="Last Name"
//           className="w-full p-2 mb-3 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
//           value={form.lastName}
//           onChange={handleChange}
//           required
//         />

//         {/* Email */}
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           className="w-full p-2 mb-3 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />

//         {/* Password */}
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="w-full p-2 mb-4 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
//           value={form.password}
//           onChange={handleChange}
//           required
//         />

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-500 hover:bg-blue-600 transition p-2 rounded text-white font-medium"
//         >
//           {loading ? "Creating..." : "Sign Up"}
//         </button>

//         <p className="text-sm text-gray-400 mt-4 text-center">
//           Already have an account?{" "}
//           <span
//             className="text-blue-400 cursor-pointer hover:underline"
//             onClick={() => router.push("/login")}
//           >
//             Login
//           </span>
//         </p>

//         <div className="mt-4 space-y-2">
//   <button
//     type="button"
//     onClick={() => signIn("google", { callbackUrl: "/oauth-success" })}
//     className="w-full bg-red-500 hover:bg-red-600 p-2 rounded text-white"
//   >
//     Continue with Google
//   </button>

//   <button
//     type="button"
//     onClick={() => signIn("github" , { callbackUrl: "/oauth-success" })}
//     className="w-full bg-gray-800 hover:bg-gray-900 p-2 rounded text-white"
//   >
//     Continue with GitHub
//   </button>
// </div>
//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Signup failed");
      }

      router.push("/login");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#060d1a" }}>
      <form
        onSubmit={handleSignup}
        className="p-8 rounded-2xl w-full max-w-sm"
        style={{
          backgroundColor: "#0c1829",
          border: "0.5px solid #185FA5",
        }}
      >
        {/* Logo Icon */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-5"
          style={{ backgroundColor: "#185FA5" }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            style={{ fill: "#E6F1FB" }}
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
          </svg>
        </div>

        <h2
          className="text-xl font-medium mb-1 text-center"
          style={{ color: "#E6F1FB" }}
        >
          Create Account
        </h2>
        <p className="text-sm text-center mb-6" style={{ color: "#378ADD" }}>
          Join us — it only takes a moment
        </p>

        {error && (
          <p className="text-sm mb-3 text-center" style={{ color: "#85B7EB" }}>
            {error}
          </p>
        )}

        {/* First & Last Name Row */}
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            name="firstName"
            placeholder="First name"
            className="w-full p-2.5 rounded-lg text-sm outline-none transition-all"
            style={{
              backgroundColor: "#070f1f",
              border: "0.5px solid #185FA5",
              color: "#E6F1FB",
            }}
            value={form.firstName}
            onChange={handleChange}
            required
            onFocus={(e) => {
              e.target.style.borderColor = "#378ADD";
              e.target.style.boxShadow = "0 0 0 3px rgba(24,95,165,0.25)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#185FA5";
              e.target.style.boxShadow = "none";
            }}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last name"
            className="w-full p-2.5 rounded-lg text-sm outline-none transition-all"
            style={{
              backgroundColor: "#070f1f",
              border: "0.5px solid #185FA5",
              color: "#E6F1FB",
            }}
            value={form.lastName}
            onChange={handleChange}
            required
            onFocus={(e) => {
              e.target.style.borderColor = "#378ADD";
              e.target.style.boxShadow = "0 0 0 3px rgba(24,95,165,0.25)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#185FA5";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email address"
          className="w-full p-2.5 mb-2 rounded-lg text-sm outline-none transition-all"
          style={{
            backgroundColor: "#070f1f",
            border: "0.5px solid #185FA5",
            color: "#E6F1FB",
          }}
          value={form.email}
          onChange={handleChange}
          required
          onFocus={(e) => {
            e.target.style.borderColor = "#378ADD";
            e.target.style.boxShadow = "0 0 0 3px rgba(24,95,165,0.25)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#185FA5";
            e.target.style.boxShadow = "none";
          }}
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-2.5 mb-4 rounded-lg text-sm outline-none transition-all"
          style={{
            backgroundColor: "#070f1f",
            border: "0.5px solid #185FA5",
            color: "#E6F1FB",
          }}
          value={form.password}
          onChange={handleChange}
          required
          onFocus={(e) => {
            e.target.style.borderColor = "#378ADD";
            e.target.style.boxShadow = "0 0 0 3px rgba(24,95,165,0.25)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#185FA5";
            e.target.style.boxShadow = "none";
          }}
        />

        {/* Sign Up Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full p-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ backgroundColor: "#185FA5", color: "#E6F1FB", border: "none" }}
          onMouseEnter={(e) =>
            ((e.target as HTMLButtonElement).style.backgroundColor = "#378ADD")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLButtonElement).style.backgroundColor = "#185FA5")
          }
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1" style={{ height: "0.5px", backgroundColor: "#0C447C" }} />
      
          <div className="flex-1" style={{ height: "0.5px", backgroundColor: "#0C447C" }} />
        </div>

        {/* Social Buttons */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/oauth-success" })}
            className="w-full p-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-all"
            style={{
              backgroundColor: "#070f1f",
              border: "0.5px solid #185FA5",
              color: "#85B7EB",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#378ADD";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#0c1829";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#185FA5";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#070f1f";
            }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#85B7EB" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#378ADD" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#185FA5" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#0C447C" />
            </svg>
            Continue with Google
          </button>

          {/* <button
            type="button"
            onClick={() => signIn("github", { callbackUrl: "/oauth-success" })}
            className="w-full p-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-all"
            style={{
              backgroundColor: "#070f1f",
              border: "0.5px solid #185FA5",
              color: "#85B7EB",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#378ADD";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#0c1829";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#185FA5";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#070f1f";
            }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="#85B7EB">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Continue with GitHub
          </button> */}
        </div>

        <p className="text-sm text-center mt-5" style={{ color: "#378ADD" }}>
          Already have an account?{" "}
          <span
            className="cursor-pointer hover:underline"
            style={{ color: "#85B7EB" }}
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}