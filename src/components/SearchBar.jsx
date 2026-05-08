function SearchBar({ search, setSearch, onSearch }) {
  return (
    <div className="input-group mb-4">
      <input
        type="text"
        className="form-control"
        placeholder="Es.Milano..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button className="btn btn-primary" onClick={onSearch}>
        Cerca
      </button>
    </div>
  )
}

export default SearchBar
