function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="user-search">Search users</label>
      <input
        id="user-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name, username, email or phone"
      />
    </div>
  )
}

export default SearchBar
