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

export interface TVcreatedBy {
  id: number;
  credit_id: string;
  name: string;
  original_name: string;
  gender: number;
  profile_path: string;
}

export interface Genres {
  id: number;
  name: string;
}

export interface TVEpisode {
  id: number;
  name: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  air_date: string;
  episode_number: number;
  episode_type: string;
  production_code: string;
  runtime: number;
  season_number: number;
  show_id: number;
  still_path: string;
}

export interface Companies {
  id: number;
  logo_path: string;
  name: string;
  origin_country: string;
}

export interface Countries {
  iso_3166_1: string;
  name: string;
}

export interface TvSeasons {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
  vote_average: number;
}

export interface Languages {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface BelongsToCollection {
  id: number;
  name: string;
  poster_path: string;
  backdrop_path: string;
}

export interface IGetDetailTv {
  adult: boolean;
  backdrop_path: string;
  created_by: TVcreatedBy[];
  episode_run_time: number[];
  first_air_date: string;
  genres: Genres[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: TVEpisode;
  name: string;
  next_episode_to_air: TVEpisode;
  networks: Companies[];
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: Companies[];
  production_countries: Countries[];
  seasons: TvSeasons[];
  spoken_languages: Languages[];
  status: string;
  tagline: string;
  type: string;
  vote_average: number;
  vote_count: number;
}

export interface IGetDetailMovie {
  adult: boolean;
  backdrop_path: string;
  belongs_to_collection: BelongsToCollection;
  budget: number;
  genres: Genres[];
  homepage: string;
  id: number;
  imdb_id: string;
  origin_country: string[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: Companies[];
  production_countries: Countries[];
  release_date: string;
  revenue: number;
  runtime: number;
  spoken_languages: Languages[];
  status: string;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export async function nowPlaying(): Promise<IGetMovieResult> {
  const res = await fetch(
    `${BASE_PATH}/movie/now_playing?api_key=${API_KEY}&language=ko-kr&page=1&region=kr`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function upComing(): Promise<IGetMovieResult> {
  const res = await fetch(
    `${BASE_PATH}/movie/upcoming?api_key=${API_KEY}&language=ko-kr&page=1&region=kr`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function topRated(): Promise<IGetMovieResult> {
  const res = await fetch(
    `${BASE_PATH}/movie/top_rated?api_key=${API_KEY}&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function onTheAir(): Promise<IGetTvResult> {
  const res = await fetch(
    `${BASE_PATH}/tv/on_the_air?api_key=${API_KEY}&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function airingToday(): Promise<IGetTvResult> {
  const res = await fetch(
    `${BASE_PATH}/tv/airing_today?api_key=${API_KEY}&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function topRatedTv(): Promise<IGetTvResult> {
  const res = await fetch(
    `${BASE_PATH}/tv/top_rated?api_key=${API_KEY}&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function popularTv(): Promise<IGetTvResult> {
  const res = await fetch(
    `${BASE_PATH}/tv/popular?api_key=${API_KEY}&language=ko-kr&page=1`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function searchContents(
  keyword: string | null,
  page: number = 1
): Promise<IGetMovieResult> {
  const res = await fetch(
    `${BASE_PATH}/search/movie?api_key=${API_KEY}&query=${keyword}&include_adult=false&language=ko-kr&page=${page}`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function searchTvContents(
  keyword: string | null,
  page: number = 1
): Promise<IGetTvResult> {
  const res = await fetch(
    `${BASE_PATH}/search/tv?api_key=${API_KEY}&query=${keyword}&include_adult=false&language=ko-kr&page=${page}`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function getGenres() {
  const res = await fetch(
    `${BASE_PATH}/genre/movie/list?api_key=${API_KEY}&language=ko-kr`,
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

export async function getVideos(id: number | undefined, type: "movie" | "tv") {
  const res = await fetch(
    `${BASE_PATH}/${type}/${id}/videos?api_key=${API_KEY}&language=ko-KR`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function getVideosEN(
  id: number | undefined,
  type: "movie" | "tv"
) {
  const res = await fetch(
    `${BASE_PATH}/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function DetailMovie(id: number | null): Promise<IGetDetailMovie> {
  const res = await fetch(
    `${BASE_PATH}/movie/${id}?api_key=${API_KEY}&language=ko-KR`,
    { cache: "no-store" }
  );
  return res.json();
}

export async function DetailTv(id: number | null): Promise<IGetDetailTv> {
  const res = await fetch(
    `${BASE_PATH}/tv/${id}?api_key=${API_KEY}&language=ko-KR`,
    { cache: "no-store" }
  );
  return res.json();
}
