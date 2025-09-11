export interface MovieType{
    Search:{
        Title: string ;
        Year: string ;
        imdbID: string ;
        Type: string ;
        Poster: string ;
    }[];
    totalResults: string ;
    Response: string ;
}

export interface searchBarProps{
    searchString: string ;
    onSearch: (e : React.ChangeEvent<HTMLInputElement>) => void;
}

export interface MovieDetails{
    Title: string;
    Year: string;
    Released: string;
    Plot: string;
    Poster:string;
    imdbRating: string;
    imdbVotes: string;
    Type: string;
}