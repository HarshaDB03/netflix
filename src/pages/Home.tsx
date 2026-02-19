import React, { useState } from "react";
import Navbar from "../components/layout/Navbar";
import MovieBanner from "../components/movies/MovieBanner";
import MovieRow from "../components/movies/MovieRow";
import MovieModal from "../components/movies/MovieModal";
import { MOVIE_CATEGORIES } from "../utils/constants";

const Home: React.FC = () => {
    const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);

    const handleMovieClick = (id: string) => {
        setSelectedMovieId(id);
    };

    return (
        <div className="min-h-screen bg-[#141414]">
            <Navbar />

            {/* Banner */}
            <MovieBanner
                onInfoClick={handleMovieClick}
            />

            {/* Movie Rows */}
            <div className="-mt-24 relative z-10">
                {MOVIE_CATEGORIES.map((category) => (
                    <MovieRow
                        key={category.query}
                        title={category.title}
                        query={category.query}
                        onMovieClick={handleMovieClick}
                    />
                ))}
            </div>

            {/* Footer */}
            <footer className="px-6 md:px-12 py-12 mt-8 border-t border-gray-800">
                <div className="max-w-5xl mx-auto">
                    <p className="text-gray-500 text-sm mb-4">
                        Questions? Contact us.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-gray-500 text-xs">
                        <a href="#" className="hover:underline">FAQ</a>
                        <a href="#" className="hover:underline">Help Center</a>
                        <a href="#" className="hover:underline">Account</a>
                        <a href="#" className="hover:underline">Media Center</a>
                        <a href="#" className="hover:underline">Investor Relations</a>
                        <a href="#" className="hover:underline">Jobs</a>
                        <a href="#" className="hover:underline">Ways to Watch</a>
                        <a href="#" className="hover:underline">Terms of Use</a>
                        <a href="#" className="hover:underline">Privacy</a>
                        <a href="#" className="hover:underline">Cookie Preferences</a>
                        <a href="#" className="hover:underline">Corporate Information</a>
                        <a href="#" className="hover:underline">Contact Us</a>
                    </div>
                    <p className="text-gray-600 text-xs mt-6">© 2024 Netflix Demo. Powered by OMDB API.</p>
                </div>
            </footer>

            {/* Movie Modal */}
            <MovieModal
                movieId={selectedMovieId}
                onClose={() => setSelectedMovieId(null)}
            />
        </div>
    );
};

export default Home;
