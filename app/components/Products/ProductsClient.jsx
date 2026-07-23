"use client";

import { useState } from "react";
import products from "../../data/products";
import ProductFilter from "./ProductFilter";
import ProductGrid from "./ProductGrid";

export default function ProductsClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = products.filter((item) => {
    const matchName = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item.category === category;

    return matchName && matchCategory;
  });

  return (
    <>
      <ProductFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <ProductGrid products={filtered} />
    </>
  );
}