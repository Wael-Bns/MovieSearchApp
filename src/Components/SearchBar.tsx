import { TextField } from "@mui/material";
import type { searchBarProps } from "../types";

export default function SearchBar({searchString,onSearch}:searchBarProps){
    return (
        <div className="searchbar">
            <TextField value={searchString} label="Search for a movie ..." variant="outlined" onChange={onSearch} />
        </div>
    )
}