import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import ProductCard from "./ProductCard";
import ProductDetails from "./ProductDetails";
import Cart from "./Cart";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  if (!savedCart) return [];

  const parsedCart = JSON.parse(savedCart);

  // normalize old cart data
  return parsedCart.map(item =>
    item.product
      ? item // already new format
      : { product: item, quantity: 1 } // old format → new
  );
});

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

  function addToCart(product) {
   setCart(prevCart => {
    const existingItem = prevCart.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      return prevCart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [
      ...prevCart,
      { product: product, quantity: 1 }
    ];
  });
}

function increaseQuantity(id) {
  setCart(prevCart =>
    prevCart.map(item =>
      item.product.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
}

function decreaseQuantity(id) {
  setCart(prevCart =>
    prevCart
      .map(item =>
        item.product.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)
  );
}


function isInCart(id) {
  // return cart.some(item => item.id === id);
  
}

function removeFromCart(id) {
  setCart(prevCart =>
    prevCart.filter(item => item.id !== id)
  );
}



  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <>
      <Navbar cartCount={cart.length} />
      <Hero />

      <Routes>
        <Route
          path="/"
          element={
            <section className="max-w-7xl mx-auto px-4 py-10">
              <h2 className="text-2xl font-bold mb-6">Products</h2>

              {loading && <p className="text-center py-20 text-gray-500">Loading products...</p>}
              {error && <p className="text-center py-20 text-red-500 font-medium">{error}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    disabled={isInCart(product.id)}
                  />
                ))}
              </div>
             
            </section>
            
          }
        />

        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart cart={cart} onIncrease={increaseQuantity} onDecrease={decreaseQuantity} onRemove={removeFromCart} />}/>
        

      </Routes>
      
      
    </>
  );
}

export default App;
