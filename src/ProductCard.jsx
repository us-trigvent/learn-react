export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 border overflow-hidden">

      <div className="h-52 flex items-center justify-center bg-gray-50 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      <div className="p-5 flex flex-col gap-2">

        <h2 className="font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 capitalize">
          {product.category}
        </p>

        <div className="flex justify-between items-center mt-3">

          <span className="text-lg font-semibold text-green-600">
            ${product.price}
          </span>

          <button className="bg-black text-white text-sm px-4 py-1.5 rounded-md hover:bg-gray-800">
            View
          </button>

        </div>

      </div>

    </div>
  );
}