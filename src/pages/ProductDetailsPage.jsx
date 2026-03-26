import { useParams } from "react-router-dom"
import ProductDetails from "../components/products/ProductDetails"
import { getProductById } from "../services/productService"

function ProductDetailsPage() {

    const { id } = useParams()

    const product = getProductById(id)

    if (!product) {
        return (
            <h1>Product not found</h1>
        )
    }

    return (
        <main>
            <ProductDetails product={product} />
        </main>
    )
}

export default ProductDetailsPage