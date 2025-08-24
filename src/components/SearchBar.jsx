import { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  // Debounce input to avoid too many API calls
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 400);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (debounced.trim()) onSearch(debounced.trim());
  }, [debounced]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl flex rounded-2xl overflow-hidden shadow-xl shadow-cyan-500/10"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies, series…"
        className="flex-1 px-5 py-3 bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 font-semibold"
        aria-label="Search"
      >
        Search
      </button>
    </form>
  );
}