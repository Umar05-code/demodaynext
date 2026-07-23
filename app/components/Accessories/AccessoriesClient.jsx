"use client";

import { useState } from "react";
import accessories from "../../data/accessories";
import AccessoriesFilter from "./AccessoriesFilter";
import AccessoriesGrid from ".//AccessoriesGrid";

export default function AccessoriesClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = accessories.filter((item) => {
    const matchName = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item.category === category;

    return matchName && matchCategory;
  });

  return (
    <>
      <AccessoriesFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <AccessoriesGrid accessories={filtered} />
    </>
  );
}