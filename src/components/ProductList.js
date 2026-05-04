export default function ProductList({ products, onAdd }) {
  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map(product => (
          <li key={product.id} style={{ marginBottom: '10px' }}>
            {product.name}: ${product.price}
            <button onClick={() => onAdd(product)} style={{ marginLeft: '10px' }}>Add</button>
          </li>
        ))}
      </ul>
    </div>
  );
}