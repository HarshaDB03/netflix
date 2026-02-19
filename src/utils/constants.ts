export const OMDB_API_KEY = "eaad88c9";
export const OMDB_BASE_URL = "https://www.omdbapi.com/";

export const MOVIE_CATEGORIES = [
    { title: "Trending Now", query: "Avengers" },
    { title: "Action Blockbusters", query: "Batman" },
    { title: "Sci-Fi Adventures", query: "Star Wars" },
    { title: "Comedy Hits", query: "Comedy" },
    { title: "Thriller & Suspense", query: "Inception" },
    { title: "Epic Sagas", query: "Lord of the Rings" },
] as const;

export const FEATURED_MOVIES = [
    "tt4154796", // Avengers: Endgame
    "tt0468569", // The Dark Knight
    "tt0133093", // The Matrix
    "tt0076759", // Star Wars
    "tt1375666", // Inception
];

export const AUTH_STORAGE_KEY = "netflix_users";
export const CURRENT_USER_KEY = "netflix_current_user";
