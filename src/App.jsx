import { useState, useEffect } from 'react';
import { db } from './data/db.js';

import Ejemplo from './components/Ejemplo.jsx';
import Header from './components/Header.jsx';
import Guitar from './components/Guitar.jsx';
import Footer from './components/Footer.jsx';

// Límite de unidades por producto (página 32)
const MAX_QUANTITY = 5;

function App() {
  const [data, setData] = useState([]);

  // Páginas 20 y 33-34: estado del carrito, se lee de localStorage para que
  // los productos seleccionados no desaparezcan al recargar la página.
  const [cart, setCart] = useState(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error('Error leyendo el carrito de localStorage:', error);
      return [];
    }
  });

  useEffect(() => {
    setData(db);
    console.log('Productos cargados desde db.js:', db);
  }, []);

  // Página 34: en vez de guardar el carrito manualmente (lo que causaba la
  // inconsistencia de la página 33), usamos useEffect. Se ejecuta cada vez
  // que `cart` cambia, por lo que siempre guarda el valor actualizado.
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error guardando el carrito en localStorage:', error);
    }
  }, [cart]);

  // Páginas 20-22: agregar al carrito. Si ya existe incrementa su cantidad,
  // si no existe lo agrega por primera vez con cantidad 1.
  function addToCart(item) {
    const existGuitar = cart.findIndex(guitar => guitar.id === item.id);
    if (existGuitar >= 0) {
      const updateCart = [...cart];
      updateCart[existGuitar].quantity++;
      setCart(updateCart);
    } else {
      item.quantity = 1;
      setCart([...cart, item]);
    }
  }

  // Páginas 30-31: eliminar un producto del carrito filtrando por id.
  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id));
  }

  // Páginas 31-32: incrementar la cantidad sin mutar el arreglo original,
  // respetando el máximo permitido.
  function increaseQuantity(id) {
    const updateQuantity = cart.map(guitar => {
      if (guitar.id === id && guitar.quantity < MAX_QUANTITY) {
        return {
          ...guitar,
          quantity: guitar.quantity + 1,
        };
      }
      return guitar;
    });
    setCart(updateQuantity);
  }

  // Página 32: decremento de la cantidad (reto del documento).
  function decreaseQuantity(id) {
    const updateQuantity = cart.map(guitar => {
      if (guitar.id === id && guitar.quantity > 1) {
        return {
          ...guitar,
          quantity: guitar.quantity - 1,
        };
      }
      return guitar;
    });
    setCart(updateQuantity);
  }

  // Páginas 32-33: vaciar el carrito.
  function clearCart() {
    setCart([]);
  }

  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        clearCart={clearCart}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">
          Nuestra Colección
        </h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))}
        </div>

         {/* Ejercicio useEffect */}
        <Ejemplo />
      </main>

      <Footer />
    </>
  );
}

export default App;
