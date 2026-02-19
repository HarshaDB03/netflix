import React, { useEffect } from "react";
import { useMovieDetails } from "../../hooks/useMovies";

interface Props {
    movieId: string | null;
    onClose: () => void;
}

const MovieModal: React.FC<Props> = ({ movieId, onClose }) => {
    const { data: movie, isLoading } = useMovieDetails(movieId);

    useEffect(() => {
        if (movieId) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [movieId]);

    if (!movieId) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className="relative w-full max-w-3xl max-h-[90vh] bg-[#181818] rounded-xl overflow-y-auto shadow-2xl animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#181818] flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer"
                >
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {isLoading ? (
                    <div className="p-8 space-y-4">
                        <div className="h-64 skeleton rounded-t-xl" />
                        <div className="h-8 w-3/4 skeleton rounded" />
                        <div className="h-4 w-full skeleton rounded" />
                        <div className="h-4 w-full skeleton rounded" />
                        <div className="h-4 w-2/3 skeleton rounded" />
                    </div>
                ) : movie ? (
                    <>
                        {/* Hero section */}
                        <div className="relative h-80 md:h-96 overflow-hidden rounded-t-xl">
                            {movie.Poster && movie.Poster !== "N/A" ? (
                                <img
                                    src={movie.Poster}
                                    alt={movie.Title}
                                    className="w-full h-full object-cover object-top blur-sm scale-110 opacity-50"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-[#2F2F2F] to-[#1a1a1a]" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/50 to-transparent" />

                            <div className="absolute bottom-6 left-6 md:left-8 right-6 z-10">
                                <h2 className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
                                    {movie.Title}
                                </h2>
                                <div className="flex flex-wrap items-center gap-3">
                                    <button className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black font-bold px-6 py-2 rounded-md transition-colors cursor-pointer">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                        Play
                                    </button>
                                    <button className="w-9 h-9 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors cursor-pointer">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        </svg>
                                    </button>
                                    <button className="w-9 h-9 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors cursor-pointer">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Details section */}
                        <div className="p-6 md:p-8">
                            <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                                {/* Left column */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4 text-sm">
                                        {movie.imdbRating !== "N/A" && (
                                            <span className="text-green-400 font-bold text-base">
                                                {movie.imdbRating}/10
                                            </span>
                                        )}
                                        <span className="text-gray-400">{movie.Year}</span>
                                        {movie.Rated !== "N/A" && (
                                            <span className="border border-gray-500 text-gray-400 px-2 py-0.5 text-xs rounded">
                                                {movie.Rated}
                                            </span>
                                        )}
                                        {movie.Runtime !== "N/A" && (
                                            <span className="text-gray-400">{movie.Runtime}</span>
                                        )}
                                    </div>

                                    <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                                        {movie.Plot !== "N/A" ? movie.Plot : "No description available."}
                                    </p>
                                </div>

                                {/* Right column */}
                                <div className="md:w-52 space-y-3 text-sm">
                                    {movie.Genre !== "N/A" && (
                                        <div>
                                            <span className="text-gray-500">Genres: </span>
                                            <span className="text-white">{movie.Genre}</span>
                                        </div>
                                    )}
                                    {movie.Director !== "N/A" && (
                                        <div>
                                            <span className="text-gray-500">Director: </span>
                                            <span className="text-white">{movie.Director}</span>
                                        </div>
                                    )}
                                    {movie.Actors !== "N/A" && (
                                        <div>
                                            <span className="text-gray-500">Cast: </span>
                                            <span className="text-white">{movie.Actors}</span>
                                        </div>
                                    )}
                                    {movie.Language !== "N/A" && (
                                        <div>
                                            <span className="text-gray-500">Language: </span>
                                            <span className="text-white">{movie.Language}</span>
                                        </div>
                                    )}
                                    {movie.Awards !== "N/A" && (
                                        <div>
                                            <span className="text-gray-500">Awards: </span>
                                            <span className="text-white">{movie.Awards}</span>
                                        </div>
                                    )}
                                    {movie.BoxOffice && movie.BoxOffice !== "N/A" && (
                                        <div>
                                            <span className="text-gray-500">Box Office: </span>
                                            <span className="text-white">{movie.BoxOffice}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="p-8 text-center text-gray-400">
                        <p>Failed to load movie details.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MovieModal;
