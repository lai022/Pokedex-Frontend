"use client";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
  handleSearch: () => void;
}

export default function SearchBar({ search, setSearch, handleSearch }: SearchBarProps) {
  return (
    <div className="input-group mb-3 position-sticky top-5 z-10 bg-light">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Pokemon Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        className="btn"
        style={{ backgroundColor: "orange", color: "white", fontWeight: "bold" }}
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}