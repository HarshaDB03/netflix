import omdbClient from "../utils/fetcher";

export interface MovieSearchResult {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
}

export interface MovieDetail {
    Title: string;
    Year: string;
    Rated: string;
    Released: string;
    Runtime: string;
    Genre: string;
    Director: string;
    Writer: string;
    Actors: string;
    Plot: string;
    Language: string;
    Country: string;
    Awards: string;
    Poster: string;
    Ratings: { Source: string; Value: string }[];
    Metascore: string;
    imdbRating: string;
    imdbVotes: string;
    imdbID: string;
    Type: string;
    DVD: string;
    BoxOffice: string;
    Production: string;
    Website: string;
}

export interface SearchResponse {
    Search: MovieSearchResult[];
    totalResults: string;
    Response: string;
}

export const searchMovies = async (query: string): Promise<MovieSearchResult[]> => {
    const response = await omdbClient.get<SearchResponse>("", {
        params: { s: query },
    });
    return response.data.Search || [];
};

export const getMovieById = async (id: string): Promise<MovieDetail> => {
    const response = await omdbClient.get<MovieDetail>("", {
        params: { i: id, plot: "full" },
    });
    return response.data;
};
