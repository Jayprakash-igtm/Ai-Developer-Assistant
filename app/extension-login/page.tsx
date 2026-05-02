"use client";

import { useEffect, useState } from "react";

export default function ExtensionLogin() {
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    async function connect() {
      const res = await fetch("/api/get-token");
      const data = await res.json();

      if (!res.ok || !data.token) {
        window.location.href = "/login?source=extension";
        return;
      }

      // Show helper UI
      setShowHelp(true);

      // Trigger VS Code
      window.location.href =
        `vscode://ai-productivity-extension.ai-productivity-tracker?token=${data.token}`;
    }

    connect();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white text-center">
      <h2 className="text-xl font-semibold mb-3">
        Connecting to VS Code...
      </h2>

      {showHelp && (
        <p className="text-gray-400">
          👉 Click <b>`Open VS Code`</b> in the popup to continue
        </p>
      )}

      <button
  className="mt-4 bg-blue-500 px-4 py-2 rounded"
  onClick={() => {
    window.location.href =
      "vscode://ai-productivity-extension.ai-productivity-tracker";
  }}
>
  Open VS Code Manually
</button>
    </div>
  );
}