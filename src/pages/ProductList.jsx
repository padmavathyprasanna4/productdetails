import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch("https://fakestoreapi.com/products");
                if (!res.ok) throw new Error("Failed to fetch products");

                const data = await res.json();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    return (
        <div className="container py-4">
            <h2 className="mb-3">Product List</h2>

            {loading && <div className="alert alert-info">Loading products...</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            {!loading && !error && (
                <div className="row g-3">
                    {products.map((product) => (
                        <div key={product.id} className="col-md-4">
                            <div className="card h-100">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="card-img-top p-3"
                                    style={{ height: "200px", objectFit: "contain" }}
                                />

                                <div className="card-body d-flex flex-column">
                                    <h6 className="card-title">{product.title}</h6>
                                    <p className="fw-bold text-success">
                                        ₹{(product.price * 83).toFixed(2)}
                                    </p>

                                    <Link
                                        to={`/product/${product.id}`}
                                        className="btn btn-primary mt-auto"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
