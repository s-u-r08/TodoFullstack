
function SearchBar({ search, setSearch }) {
    return (
        <input
            type="search"
            placeholder="Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
        />
    );
}

export default SearchBar;
