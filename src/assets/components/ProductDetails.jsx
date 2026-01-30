import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import ProductDetailsCard from "./ProductDetailsCard"
import axios from "axios"

const firstEndpoint = 'https://fakestoreapi.com/products/';

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState({});

    useEffect(() => {
        axios.get(firstEndpoint + id)
            .then((response) => setProduct(response.data))
            .catch((error) => console.log(error)
            )
    }, [])

    return (
        <>
            <div>
                <h2>
                    <ProductDetailsCard
                        name={product.name} />
                </h2>
            </div>
        </>
    )
}

export default ProductDetails