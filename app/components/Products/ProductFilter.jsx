"use client";

export default function ProductFilter({
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <div className="filter-box">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="All">All</option>
  <option value="X Series">X Series</option>
  <option value="V Series">V Series</option>
  <option value="Y Series">Y Series</option>
  <option value="T Series">T Series</option>
</select>
    </div>
  );
}