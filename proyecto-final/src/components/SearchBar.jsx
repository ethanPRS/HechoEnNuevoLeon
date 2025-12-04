import "../css/SearchBar.css";

function SearchBar({ onSearch }) {
  return (
    <div className="searchbar-container">
      <div id="search-bar">
        <img src="/Icons/lupa.png" alt="Buscar" />
        <input
          type="text"
          placeholder="Buscar Productos"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchBar;
