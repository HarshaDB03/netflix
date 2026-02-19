import { useQuery } from "@tanstack/react-query";
import { searchMovies, getMovieById } from "../api/omdb";
import type { MovieSearchResult, MovieDetail } from "../api/omdb";

export const useSearchMovies = (query: string) => {
    return useQuery<MovieSearchResult[], Error>({
        queryKey: ["movies", "search", query],
        queryFn: () => searchMovies(query),
        enabled: !!query,
        staleTime: 1000 * 60 * 10, // 10 minutes
        retry: 2,
    });
};

export const useMovieDetails = (id: string | null) => {
    return useQuery<MovieDetail, Error>({
        queryKey: ["movies", "detail", id],
        queryFn: () => getMovieById(id!),
        enabled: !!id,
        staleTime: 1000 * 60 * 30, // 30 minutes
    });
};
