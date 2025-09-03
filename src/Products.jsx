import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Products() {
  const { categoryName } = useParams(); // ده بيكون slug
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${categoryName}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ Products Fetched:", data.products);
        setProducts(data.products);
      })
      .catch((err) => console.error("❌ Fetch Error:", err));
  }, [categoryName]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Products in "{categoryName}"
      </h2>
      <div className="grid grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-40 object-cover mb-3 rounded"
            />
            <h3 className="font-semibold">{product.title}</h3>
            <p className="text-gray-600">${product.price}</p>
            <Link
              to={`/product/${product.id}`}
              className="text-blue-600 hover:underline block mt-2"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
