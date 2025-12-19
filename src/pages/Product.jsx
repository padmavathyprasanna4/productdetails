import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Product() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProduct() {
            try {
                const res = await fetch(
                    `https://fakestoreapi.com/products/${id}`
                );
                if (!res.ok) throw new Error("Product not found");

                const data = await res.json();
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    return (
        <div className="container py-4">
            <Link to="/" className="btn btn-outline-secondary mb-3">
                ← Back to Products
            </Link>

            {loading && <div className="alert alert-info">Loading product...</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            {!loading && !error && product && (
                <div className="card">
                    <div className="row g-0">
                        <div className="col-md-4 text-center p-3">
                            <img
                                src={product.image}
                                alt={product.title}
                                style={{ maxHeight: "300px", objectFit: "contain" }}
                                className="img-fluid"
                            />
                        </div>

                        <div className="col-md-8">
                            <div className="card-body">
                                <h3>{product.title}</h3>
                                <h4 className="text-success">
                                    ₹{(product.price * 83).toFixed(2)}
                                </h4>

                                <p className="text-muted">{product.category}</p>
                                <p>{product.description}</p>

                                <span className="badge bg-primary">
                                    Rating: {product.rating?.rate}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
