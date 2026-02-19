import React from "react";
import type { MovieSearchResult } from "../../api/omdb";

interface Props {
    movie: MovieSearchResult;
    onClick: (id: string) => void;
}

const MovieCard: React.FC<Props> = ({ movie, onClick }) => {
    const hasPoster = movie.Poster && movie.Poster !== "N/A";

    return (
        <div
            onClick={() => onClick(movie.imdbID)}
            className="relative flex-shrink-0 w-[160px] md:w-[200px] lg:w-[240px] cursor-pointer group transition-transform duration-300 hover:scale-110 hover:z-10"
        >
            <div className="rounded-md overflow-hidden shadow-lg aspect-[2/3] bg-[#2F2F2F]">
                {hasPoster ? (
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="w-full h-full object-cover transition-opacity duration-300"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2F2F2F] to-[#1a1a1a] p-4">
                        <span className="text-center text-sm text-gray-400">{movie.Title}</span>
                    </div>
                )}
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                <h3 className="text-white text-sm font-semibold leading-tight mb-1 line-clamp-2">
                    {movie.Title}
                </h3>
                <p className="text-gray-300 text-xs">{movie.Year}</p>
                <div className="flex items-center gap-2 mt-2">
                    <button className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors">
                        <svg className="w-4 h-4 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </button>
                    <button className="w-7 h-7 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                    <button className="w-7 h-7 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors ml-auto">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
