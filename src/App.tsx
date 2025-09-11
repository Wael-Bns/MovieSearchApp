import { useEffect, useState } from 'react';
import './App.css'
import MovieDisplayer from './Components/MovieDisplayer'
import SearchBar from './Components/SearchBar'

function App() {
  const [searchString, setSearchString] = useState<string>("");  
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");

  //UseEffects ....
  useEffect(() => {
    const handle = setTimeout(() => {
      setDebouncedQuery(searchString);
    },500);
    return () => {
      clearTimeout(handle);
    }
  },[searchString]);

  //handle functions ...
  const onSearch = (e : React.ChangeEvent<HTMLInputElement>) => {
    setSearchString(e.target.value);
  }
  
  return (
    <div>
      <SearchBar onSearch = {onSearch} searchString = {searchString}/>
      <MovieDisplayer searchString = {debouncedQuery}/>
    </div>
  )
}

export default App
