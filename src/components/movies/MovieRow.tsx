import React, { useRef, useState } from "react";
import { useSearchMovies } from "../../hooks/useMovies";
import MovieCard from "./MovieCard";

interface Props {
    title: string;
    query: string;
    onMovieClick: (id: string) => void;
}

const MovieRow: React.FC<Props> = ({ title, query, onMovieClick }) => {
    const { data: movies, isLoading } = useSearchMovies(query);
    const rowRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const handleScroll = () => {
        if (!rowRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
        setShowLeftArrow(scrollLeft > 20);
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
    };

    const scroll = (direction: "left" | "right") => {
        if (!rowRef.current) return;
        const scrollAmount = rowRef.current.clientWidth * 0.8;
        rowRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    return (
        <div className="mb-8 md:mb-12 relative group/row">
            <h2 className="text-lg md:text-xl font-bold text-white mb-3 px-6 md:px-12">
                {title}
            </h2>

            <div className="relative">
                {/* Left Arrow */}
                {showLeftArrow && (
                    <button
                        onClick={() => scroll("left")}
                        className="absolute left-0 top-0 bottom-0 z-20 w-12 bg-gradient-to-r from-[#141414] to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer"
                    >
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}

                {/* Right Arrow */}
                {showRightArrow && (
                    <button
                        onClick={() => scroll("right")}
                        className="absolute right-0 top-0 bottom-0 z-20 w-12 bg-gradient-to-l from-[#141414] to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer"
                    >
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                )}

                {/* Movie list */}
                <div
                    ref={rowRef}
                    onScroll={handleScroll}
                    className="flex gap-2 overflow-x-auto scrollbar-hide px-6 md:px-12 py-2"
                >
                    {isLoading
                        ? Array.from({ length: 8 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex-shrink-0 w-[160px] md:w-[200px] lg:w-[240px] aspect-[2/3] skeleton rounded-md"
                            />
                        ))
                        : movies?.map((movie) => (
                            <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
                        ))}
                </div>
            </div>
        </div>
    );
};

export default MovieRow;
