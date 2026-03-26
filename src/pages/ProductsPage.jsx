import ProductsGallery from "../components/products/ProductsGallery"
import { getAllProducts } from "../services/productService"

function ProductsPage() {

    const allProducts = getAllProducts();

    return (
        <main>
            <ProductsGallery products={allProducts} />
        </main>
    )
}

export default ProductsPage