// "use client";

// import { useEffect } from "react";
// import { useSession } from "next-auth/react";

// export default function OAuthSuccess() {
//   const { data: session } = useSession();

//   useEffect(() => {
//     if (session?.jwt) {
//       fetch("/api/auth/set-token", {
//         method: "POST",
//         body: JSON.stringify({ token: session.jwt }),
//       }).then(() => {
//         window.location.href = "/dashboard";
//       });
//     }
//   }, [session]);

//   return <p>Logging you in...</p>;
// }

"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";

export default function OAuthSuccess() {
  const { data: session } = useSession();
  const searchParams = useSearchParams();

  const source = searchParams.get("source");

  console.log("SOURCE:", source);

  useEffect(() => {
    if (session?.jwt) {
      fetch("/api/auth/set-token", {
        method: "POST",
        body: JSON.stringify({ token: session.jwt }),
      }).then(() => {
        if (source === "extension") {
          window.location.href = "/extension-login?source=extension";
        } else {
          window.location.href = "/dashboard";
        }
      });
    }
  }, [session]);

  return <p>Logging you in...</p>;
}