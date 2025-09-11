import { useEffect, useRef, useState } from "react";
import { type MovieDetails, type MovieType } from "../types";
import { getMovieDetails, getMovies } from "../Services/OmdbService";
import { Alert, Box, Button, CircularProgress, Modal } from "@mui/material";
import StyledMovieDisplayer, { StyledMovieCard, StyledMovieModal } from "../Styles/styles";
import axios from "axios";

export default function MovieDisplayer({searchString} : {searchString:string}){
    const [movies, setMovies] = useState<MovieType | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [isopen, setIsopen] = useState<boolean>(false);
    const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
    const controller = useRef(new AbortController());

    useEffect(() =>{
        const getData = async function () {
          try{
                setLoading(true);
                const movies = await getMovies(searchString,controller.signal);
                setMovies(movies);
          }
          catch(err){
            if(axios.isCancel(err)) return;
            //needs a user error here , not only in the browser console
            console.error("Loading of movies error : ",err);
          }
          finally{
            setLoading(false);
          }
        }
        getData();
        return () => controller.current.abort();
      },[searchString]);

      const handleClose = () => {
        setIsopen(false);
        setMovieDetails(null);
      }

      const handleShowDetails = async function (e:React.MouseEvent<HTMLButtonElement>) {
        try{
            const details = await getMovieDetails(e.currentTarget.id);
            setMovieDetails(details);
            setIsopen(true);
        }
        catch(err){
            console.error("error in handleShowDetails function", err);
        }
      }

    return (<StyledMovieDisplayer>
        {loading && <CircularProgress />}
        {!loading && movies?.Response === "True" && 
        movies?.Search.map(movie => 
        (<StyledMovieCard key={movie.imdbID} className="movieCard">
                <img 
                    src={movie.Poster} 
                    alt={movie.Title} 
                    className="movieImage"
                />
                <h3>{movie.Title}</h3>
                <Button variant="contained" aria-label={`Show details for ${movie.Title}`} id={movie.imdbID} onClick={handleShowDetails}>Details</Button>
        </StyledMovieCard>))}

        {(!loading && movies?.Response === "False") && <Alert severity="error">There is no movie or serie with this name !</Alert>}
        
        {<Modal open={isopen} onClose={handleClose}>
            <StyledMovieModal>
              <Box sx={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"5px"}}>
                  <p>{movieDetails?.Title}</p>
                  <img src={movieDetails?.Poster} alt="movie poster" className="modalimage"/>
                  <p>Type: {movieDetails?.Type}</p>
                  <p>Year: {movieDetails?.Year}</p>
                  <p>Imdb rating: {movieDetails?.imdbRating}</p>
                  <p>Description: {movieDetails?.Plot}</p>
              </Box>
            </StyledMovieModal>
        </Modal>}
    </StyledMovieDisplayer>); 
}