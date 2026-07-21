import { useEffect, useState } from "react";

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="flex justify-between mb-4">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
        To-Do Pro Max
      </h1>
      <button
        onClick={() => setDark(!dark)}
        className="px-3 py-1 bg-black text-white rounded"
      >
        {dark ? "Light" : "Dark"}
      </button>
    </div>
  );
}