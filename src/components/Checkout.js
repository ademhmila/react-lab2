export default function Checkout({ cart }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={{ marginTop: '20px', padding: '10px', borderTop: '2px solid black' }}>
      <h2>Checkout</h2>
      <h3>Total: ${total.toFixed(2)}</h3>
      <button disabled={cart.length === 0}>Proceed to Checkout</button>
    </div>
  );
}