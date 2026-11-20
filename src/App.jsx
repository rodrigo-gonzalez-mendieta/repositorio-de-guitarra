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

  // Página 20: función para agregar productos al carrito.
  function addToCart(item) {
    console.log("ya existe el producto...");
    setCart([...cart, item]);
    console.log(cart);
  }

  return (
    <>
      <Header />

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
