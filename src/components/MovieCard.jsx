export default function MovieCard({ movie }) {
  const poster = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image";
  return (
    <article className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg ring-1 ring-white/5 transition transform hover:scale-[1.02] hover:shadow-cyan-500/20">
      <img
        src={poster}
        alt={movie.Title}
        className="w-full h-80 object-cover"
        loading="lazy"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold line-clamp-2">{movie.Title}</h2>
        <p className="text-sm text-gray-400">{movie.Year}</p>
        {movie.Type && <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-gray-800">{movie.Type}</span>}
      </div>
    </article>
  );
}