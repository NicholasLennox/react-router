You’re right. I tightened it and removed repetition. This version stays linear and avoids restating the same idea.



## React Products App - Routing and Data Flow

This project introduces how a React app moves from a single view to multiple pages, and how the URL is used to select data.



## What We Built

Three routes:

* `/home`
* `/products`
* `/products/:id`

A small product dataset is used instead of an API.



## The Problem

With a single page:

* all UI lives in one place
* there is no clear way to represent “one specific item”

We solve this by introducing routes and URL parameters.



## How It Works

### Routing

Routes map URLs to components:

* `/products` → `ProductsPage`
* `/products/:id` → `ProductDetailsPage`



### Data

```js
data/products.js
```

Acts as the data source for the app.



### Service Layer

```js
services/productService.js
```

Functions:

* `getAllProducts()`
* `getProductById(id)`

This keeps data access separate from components.



### Products Page

Flow:

```js
ProductsPage → ProductsGallery → ProductCard
```

* load all products
* render a list



### Product Details Page

* read `id` from URL using `useParams()`
* retrieve one product
* render full details



## Structure

```txt
src/
  pages/
  components/
    products/
    shared/
  data/
  services/
```


