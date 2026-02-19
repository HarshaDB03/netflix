import React, { useEffect, useState } from "react";
import { useMovieDetails } from "../../hooks/useMovies";
import { FEATURED_MOVIES } from "../../utils/constants";

interface Props {
    onPlayClick?: (id: string) => void;
    onInfoClick?: (id: string) => void;
}

const MovieBanner: React.FC<Props> = ({ onInfoClick }) => {
    const [featuredId, setFeaturedId] = useState(FEATURED_MOVIES[0]);
    const { data: movie, isLoading } = useMovieDetails(featuredId);

    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * FEATURED_MOVIES.length);
        setFeaturedId(FEATURED_MOVIES[randomIndex]);
    }, []);

    if (isLoading) {
        return (
            <div className="relative h-[80vh] w-full skeleton">
                <div className="absolute bottom-20 left-6 md:left-12 space-y-4">
                    <div className="h-12 w-96 skeleton rounded" />
                    <div className="h-4 w-[500px] skeleton rounded" />
                    <div className="h-4 w-80 skeleton rounded" />
                    <div className="flex gap-3 mt-4">
                        <div className="h-10 w-32 skeleton rounded-md" />
                        <div className="h-10 w-40 skeleton rounded-md" />
                    </div>
                </div>
            </div>
        );
    }

    if (!movie) return null;

    const hasPoster = movie.Poster && movie.Poster !== "N/A";

    return (
        <div className="relative h-[80vh] w-full overflow-hidden">
            {/* Background image */}
            {hasPoster && (
                <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="absolute inset-0 w-full h-full object-cover object-top blur-sm scale-110 opacity-40"
                />
            )}

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 h-full flex items-end pb-20 md:pb-28 px-6 md:px-12">
                <div className="max-w-2xl animate-fade-in">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight drop-shadow-2xl">
                        {movie.Title}
                    </h1>

                    <div className="flex items-center gap-3 mb-4 text-sm">
                        <span className="text-green-400 font-semibold">
                            {movie.imdbRating !== "N/A" ? `${movie.imdbRating}/10` : "New"}
                        </span>
                        <span className="text-gray-300">{movie.Year}</span>
                        {movie.Rated !== "N/A" && (
                            <span className="border border-gray-500 text-gray-300 px-2 py-0.5 text-xs rounded">
                                {movie.Rated}
                            </span>
                        )}
                        {movie.Runtime !== "N/A" && (
                            <span className="text-gray-300">{movie.Runtime}</span>
                        )}
                    </div>

                    <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-6 line-clamp-3 max-w-xl">
                        {movie.Plot !== "N/A" ? movie.Plot : "An epic cinematic experience."}
                    </p>

                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black font-bold px-6 md:px-8 py-2.5 rounded-md transition-colors text-base cursor-pointer">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Play
                        </button>
                        <button
                            onClick={() => onInfoClick?.(movie.imdbID)}
                            className="flex items-center gap-2 bg-gray-500/70 hover:bg-gray-500/50 text-white font-bold px-6 md:px-8 py-2.5 rounded-md transition-colors text-base backdrop-blur-sm cursor-pointer"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            More Info
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieBanner;
