"use client";

export default function AccessoriesFilter({
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <div className="filter-box">
      <input
        type="text"
        placeholder="Search accessories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Earbuds">Earbuds</option>
        <option value="Charger">Charger</option>
        <option value="Case">Case</option>
        <option value="Watch">Watch</option>
        <option value="Cable">Cable</option>
        <option value="Power Bank">Power Bank</option>
      </select>
    </div>
  );
}