import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ Product Details Fetched:", data);
        setProduct(data);
      })
      .catch((err) => console.error("❌ Fetch Error:", err));
  }, [id]);

  if (!product) {
    return <p>Loading product details...</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{product.title}</h2>
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-64 h-64 object-cover mb-4 rounded"
      />
      <p className="mb-2"><strong>Price:</strong> ${product.price}</p>
      <p className="mb-2"><strong>Brand:</strong> {product.brand}</p>
      <p className="mb-2"><strong>Category:</strong> {product.category}</p>
      <p className="mb-2"><strong>Description:</strong> {product.description}</p>
    </div>
  );
}

export default ProductDetails;
