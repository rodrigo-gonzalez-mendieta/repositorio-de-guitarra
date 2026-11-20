import { useState, useEffect } from 'react';
import { db } from './data/db.js';

import Ejemplo from './components/Ejemplo.jsx';
import Header from './components/Header.jsx';
import Guitar from './components/Guitar.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [data, setData] = useState([]);

  // Página 20: estado del carrito con useState.
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setData(db);
    console.log('Productos cargados desde db.js:', db);
  }, []);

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

  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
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
