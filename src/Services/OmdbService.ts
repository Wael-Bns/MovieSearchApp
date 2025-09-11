import axios from "axios";
import type { MovieDetails, MovieType } from "../types";

const OMDb_URL = "https://www.omdbapi.com/";
const OMDB_key = import.meta.env.VITE_OMDB_API_KEY;

const api = axios.create({
    baseURL:OMDb_URL,
    params:{
        apikey:OMDB_key
    },
    timeout:10000,
})

export async function getMovies(title:string,signal?:AbortSignal):Promise<MovieType>{
    try{
        const {data} = await api.get("",{
            params : {
                s:title,
            },
            signal,
        });
        return data;
    }
    catch(err){
        console.error("Error in getMovies", err);
        throw err;
    }
}

export async function getMovieDetails(id:string):Promise<MovieDetails>{
    try{
        const details = await api.get("",{
            params:{
                i:id
            }
        })
        return details.data;
    }
    catch(err){
        console.error("error loading movie details !",err);
        throw err;
    }
}