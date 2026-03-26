import { useEffect } from "react"
import { Link } from "react-router-dom"

function HomePage() {
    return (
        <div className="home">
            <h1>Welcome</h1>

            <p>
                This is a simple React app where we are building a product catalogue.
            </p>

            <p>
                You can browse products, view details, and see how routing works
                between pages.
            </p>

            <p>
                Each product card links to a dynamic route based on its id.
            </p>

            <Link to="/products">
                View products
            </Link>
        </div>
    )
}

export default HomePage