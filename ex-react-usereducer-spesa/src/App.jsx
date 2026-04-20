import { useState } from 'react';

// lista spesa
const products = [
  { name: 'Mela', price: 0.5 },
  { name: 'Pane', price: 1.2 },
  { name: 'Latte', price: 1.0 },
  { name: 'Pasta', price: 0.7 },
];

function App() {

  // setto var di stato per list stato
  const [addedProducts, setAddedProducts] = useState([]);
  // verifica console per l'aggiunta
  console.log(addedProducts);

  const updateProductQuantity = (name, quantity) => {
    setAddedProducts(curr => curr.map(p => {
      if (p.name === name) {
        return {
          ...p,
          quantity
        }
      }
      return p;
    }))
  }

  const addToCart = (product) => {
    const addedProduct = addedProducts.find(p => p.name === product.name);
    if (addedProduct) {
      updateProductQuantity(addedProduct.name, addedProduct.quantity + 1);
      return;
    }

    // aggiungiamo all'oggetto product la nuova proprieta richiesta(quantity)
    const productToAdd = {
      ...product,
      quantity: 1
    }
    setAddedProducts(curr => [...curr, productToAdd]);

  };

  // funzione per rimuovere item dal carrello
  const removeFromCart = product => {
    setAddedProducts(curr => curr.filter(p => p.name != product.name));
  }

  // funzione per calcolo del totale dinamico del carrello
  const total = addedProducts.reduce((acc, p) => acc + (p.price * p.quantity), 0);

  return (
    <>
      <h1>Prodotti disponibili</h1>
      <ul>
        {products.map((product, i) => {
          return <li key={i}>
            <p>{product.name} {product.price}€</p>
            <button
              // gli passiamo il prodotto da aggiungere
              onClick={() => addToCart(product)}
            >Add to cart</button>
          </li>
        })
        }
      </ul>
      {addedProducts.length > 0 && (<>
        <h2>Carrello</h2>
        <ul>
          {/* costruzione carrello con gli oggetti aggiunti*/}
          {addedProducts.map((p, i) => (
            <li key={i}>
              <p>{p.quantity} x {p.name} {p.price}€</p>
              <button
                onClick={() => removeFromCart(p)}
              >Remuve from cart</button>
            </li>
          ))}
        </ul>
        <h2>total :{total.toFixed(2)}€</h2>
      </>)}
    </>
  )
}
export default App
