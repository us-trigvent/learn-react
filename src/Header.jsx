import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 8;

    useEffect(() => {
        const fetchProducts = async () => {
            const res = await fetch("https://fakestoreapi.com/products");
            const data = await res.json();
            setProducts(data);
        };
        fetchProducts();
    }, []);
    const categories = [
        "all",
        ...new Set(products.map(p => p.category))
    ];

    const filteredProducts = products.filter(product => {

        const matchSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "all" || product.category === category;

        return matchSearch && matchCategory;

    });

    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;

    const currentProducts = filteredProducts.slice(
        indexOfFirst,
        indexOfLast
    );

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    return (

        <div className="min-h-screen bg-gray-100 px-8 py-12">

            <div className="max-w-7xl mx-auto">

                {/* Title */}

                <h1 className="text-4xl font-semibold text-center mb-10">
                    Product Store
                </h1>

                {/* Search + Filter */}

                <div className="bg-white p-6 rounded-xl shadow-sm flex flex-wrap gap-4 justify-between mb-10">

                    <input
                        type="text"
                        placeholder="Search products..."
                        className="border rounded-md px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-black"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value)
                            setCurrentPage(1)
                        }}
                    />

                    <select
                        className="border rounded-md px-4 py-2 focus:outline-none"
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value)
                            setCurrentPage(1)
                        }}
                    >

                        {categories.map(cat => (
                            <option key={cat}>{cat}</option>
                        ))}

                    </select>

                </div>

                {/* NO DATA UI */}

                {filteredProducts.length === 0 ? (

                    <div className="text-center py-24">

                        <h2 className="text-2xl font-semibold text-gray-700">
                            No products found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Try searching with a different keyword
                        </p>

                    </div>

                ) : (

                    <>
                        {/* Product Grid */}

                        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                            {currentProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}

                        </div>

                        {/* Pagination */}

                        <div className="flex justify-center mt-12 gap-2 flex-wrap">

                            {[...Array(totalPages)].map((_, index) => (

                                <button
                                    key={index}
                                    onClick={() => setCurrentPage(index + 1)}
                                    className={`px-4 py-2 rounded-md border text-sm
                  ${currentPage === index + 1
                                            ? "bg-black text-white"
                                            : "bg-white hover:bg-gray-100"
                                        }`}
                                >
                                    {index + 1}
                                </button>

                            ))}

                        </div>

                    </>

                )}

            </div>

        </div>
    );
}