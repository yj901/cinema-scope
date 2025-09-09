const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY!;
const BASE_PATH = "https://api.themoviedb.org/3";

export interface IMovie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface IGetMovieResult {
  dates?: { maximum: string; minimum: string };
  page: number;
  results: IMovie[];
  total_pages: number;
  total_results: number;
}

export interface ITv {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  first_air_date: string;
  name: string;
  vote_average: number;
  vote_count: number;
}

export interface IGetTvResult {
  dates?: { maximum: string; minimum: string };
  page: number;
  results: ITv[];
  total_pages: number;
  total_results: number;
}

export async function getMovies(): Promise<IGetMovieResult> {
  const res = await fetch(
    `${BASE_PATH}/movie/now_playing?api_key=${API_KEY}&language=ko-kr&page=1&region=kr`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function searchContents(
  keyword: string | null
): Promise<IGetMovieResult> {
  const res = await fetch(
    `${BASE_PATH}/search/movie?api_key=${API_KEY}&query=${keyword}&include_adult=false&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function searchTvContents(
  keyword: string | null
): Promise<IGetTvResult> {
  const res = await fetch(
    `${BASE_PATH}/search/tv?api_key=${API_KEY}&query=${keyword}&include_adult=false&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function searchGenres() {
  const res = await fetch(
    `${BASE_PATH}/genre/movie/list?api_key=${API_KEY}&language=ko-kr`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function getVideos(movieId: number | undefined) {
  const res = await fetch(
    `${BASE_PATH}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function getReviews(movieId: number | undefined) {
  const res = await fetch(
    `${BASE_PATH}/movie/${movieId}/reviews?api_key=${API_KEY}&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}
