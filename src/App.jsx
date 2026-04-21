import { useReducer } from 'react';


// bonus
// funzione con reducer
function cartReducer(addedProducts, action) {
  switch (action.type) {

    case 'ADD_ITEM':
      const addedProduct = addedProducts.find(p => p.name === action.payload.name);
      if (addedProduct) {
        action.payload.quantity = addedProduct.quantity + 1;
      } else {
        return [...addedProducts, {
          ...action.payload,
          quantity: 1
        }]
      };

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity < 1 || isNaN(action.payload.quantity)) {
        return addedProducts;
      }
      return addedProducts.map(p => p.name === action.payload.name ? { ...p, quantity: action.payload.quantity } : p);


    case 'REMOVE_ITEM':
      return addedProducts.filter(p => p.name != action.payload);

    default:
      return addedProducts;
  }
}

// lista spesa
const products = [
  { name: 'Mela', price: 0.5 },
  { name: 'Pane', price: 1.2 },
  { name: 'Latte', price: 1.0 },
  { name: 'Pasta', price: 0.7 },
];


function App() {

  // setto var di stato per list stato
  const [addedProducts, dispatchCart] = useReducer(cartReducer, []);
  // verifica console per l'aggiunta
  console.log(addedProducts);

  // funzione per calcolo del totale dinamico del carrello
  const total = addedProducts.reduce((acc, p) => acc + (p.price * p.quantity), 0);

  return (
    <>
      <h1>Prodotti disponibili</h1>
      <ul>
        {products.map((p, i) => {
          return <li key={i}>
            <p>{p.name} {p.price}€</p>
            <button
              // gli passiamo il prodotto da aggiungere
              onClick={() => dispatchCart({ type: 'ADD_ITEM', payload: p })}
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
              <p>
                <input type="number"
                  value={p.quantity}
                  onChange={e => dispatchCart({ type: 'UPDATE_QUANTITY', payload: { name: p.name, quantity: parseInt(e.target.value) } })} />
                <span>x {p.name}{p.price}€</span>
              </p>
              <button
                onClick={() => dispatchCart({ type: 'REMOVE_ITEM', payload: p.name })}
              >Remove from cart</button>
            </li>
          ))}
        </ul>
        <h2>total :{total.toFixed(2)}€</h2>
      </>)}
    </>
  )
}
export default App
