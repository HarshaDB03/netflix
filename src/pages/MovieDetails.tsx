import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMovieDetails } from "../hooks/useMovies";
import Navbar from "../components/layout/Navbar";

const MovieDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { data: movie, isLoading, error } = useMovieDetails(id || null);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#141414]">
                <Navbar />
                <div className="pt-20 px-6 md:px-12 max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-10 mt-10">
                        <div className="w-full md:w-80 h-[450px] skeleton rounded-lg flex-shrink-0" />
                        <div className="flex-1 space-y-4">
                            <div className="h-10 w-3/4 skeleton rounded" />
                            <div className="h-4 w-40 skeleton rounded" />
                            <div className="h-4 w-full skeleton rounded" />
                            <div className="h-4 w-full skeleton rounded" />
                            <div className="h-4 w-2/3 skeleton rounded" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="min-h-screen bg-[#141414]">
                <Navbar />
                <div className="pt-20 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-white mb-3">Movie not found</h2>
                        <p className="text-gray-400 mb-6">We couldn't find details for this movie.</p>
                        <button
                            onClick={() => navigate("/")}
                            className="bg-[#E50914] hover:bg-[#F40612] text-white px-6 py-2 rounded-md transition-colors cursor-pointer"
                        >
                            Back to Home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const hasPoster = movie.Poster && movie.Poster !== "N/A";

    return (
        <div className="min-h-screen bg-[#141414]">
            <Navbar />

            {/* Hero background */}
            <div className="relative h-[50vh] overflow-hidden">
                {hasPoster && (
                    <img
                        src={movie.Poster}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-top blur-md scale-110 opacity-30"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/70 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 -mt-60 px-6 md:px-12 max-w-6xl mx-auto pb-20">
                <div className="flex flex-col md:flex-row gap-8 md:gap-10">
                    {/* Poster */}
                    <div className="flex-shrink-0">
                        {hasPoster ? (
                            <img
                                src={movie.Poster}
                                alt={movie.Title}
                                className="w-60 md:w-72 rounded-lg shadow-2xl"
                            />
                        ) : (
                            <div className="w-60 md:w-72 aspect-[2/3] rounded-lg bg-[#2F2F2F] flex items-center justify-center">
                                <span className="text-gray-400">{movie.Title}</span>
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 animate-fade-in">
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                            {movie.Title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
                            {movie.imdbRating !== "N/A" && (
                                <span className="flex items-center gap-1 text-yellow-400 font-bold">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    {movie.imdbRating}
                                </span>
                            )}
                            <span className="text-gray-400">{movie.Year}</span>
                            {movie.Rated !== "N/A" && (
                                <span className="border border-gray-500 text-gray-400 px-2 py-0.5 text-xs rounded">
                                    {movie.Rated}
                                </span>
                            )}
                            {movie.Runtime !== "N/A" && <span className="text-gray-400">{movie.Runtime}</span>}
                        </div>

                        {movie.Genre !== "N/A" && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {movie.Genre.split(", ").map((genre) => (
                                    <span
                                        key={genre}
                                        className="bg-white/10 text-gray-200 px-3 py-1 rounded-full text-xs"
                                    >
                                        {genre}
                                    </span>
                                ))}
                            </div>
                        )}

                        <p className="text-gray-200 text-base leading-relaxed mb-8 max-w-2xl">
                            {movie.Plot !== "N/A" ? movie.Plot : "No description available."}
                        </p>

                        <div className="flex gap-3 mb-8">
                            <button className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black font-bold px-8 py-3 rounded-md transition-colors cursor-pointer">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                                Play
                            </button>
                            <button
                                onClick={() => navigate("/")}
                                className="flex items-center gap-2 bg-gray-500/50 hover:bg-gray-500/30 text-white font-semibold px-8 py-3 rounded-md transition-colors backdrop-blur-sm cursor-pointer"
                            >
                                Back to Browse
                            </button>
                        </div>

                        {/* Metadata grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm border-t border-gray-800 pt-6">
                            {movie.Director !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Director</span>
                                    <span className="text-white">{movie.Director}</span>
                                </div>
                            )}
                            {movie.Writer !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Writer</span>
                                    <span className="text-white">{movie.Writer}</span>
                                </div>
                            )}
                            {movie.Actors !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Starring</span>
                                    <span className="text-white">{movie.Actors}</span>
                                </div>
                            )}
                            {movie.Language !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Language</span>
                                    <span className="text-white">{movie.Language}</span>
                                </div>
                            )}
                            {movie.Country !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Country</span>
                                    <span className="text-white">{movie.Country}</span>
                                </div>
                            )}
                            {movie.Awards !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Awards</span>
                                    <span className="text-white">{movie.Awards}</span>
                                </div>
                            )}
                            {movie.BoxOffice && movie.BoxOffice !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Box Office</span>
                                    <span className="text-white">{movie.BoxOffice}</span>
                                </div>
                            )}
                            {movie.imdbVotes !== "N/A" && (
                                <div>
                                    <span className="text-gray-500 block mb-1">IMDB Votes</span>
                                    <span className="text-white">{movie.imdbVotes}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
