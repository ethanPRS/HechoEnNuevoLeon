import "../css/SearchBar.css";

function SearchBar(){

    return (
        <>
        <div id="search-bar">
            <img src="Icons/lupa.png" alt="Buscar"/>
            <input type="text" placeholder="Buscar Productos"/>
        </div>
        </>
        
    );

}

export default SearchBar;