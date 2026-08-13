function SearchBar({ searchQry, onSearch}){
    return(
        <input type='text' placeholder='Search' value={searchQry} onChange={onSearch}        
        />
    );
}

export default SearchBar;