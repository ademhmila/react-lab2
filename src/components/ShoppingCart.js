export default function ShoppingCart({ cart, onRemove }) {
  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <ul>
          {cart.map(item => (
            <li key={item.id} style={{ marginBottom: '10px' }}>
              {item.name} (qty: {item.quantity})
              <button onClick={() => onRemove(item.id)} style={{ marginLeft: '10px' }}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}