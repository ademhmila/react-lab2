import { useState } from 'react';
import './App.css'; // Importation du design

// --- Importation des composants du Todo App ---
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';

// --- Importation des composants du Shopping Cart ---
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';

// --- Importation des autres exercices (Optionnel, pour montrer au prof) ---
import Counter from './components/Counter';
import Calculator from './components/Calculator';
import Thermostat from './components/Thermostat';
import FruitBasket from './components/FruitBasket';

// Liste des produits disponibles pour la boutique
const AVAILABLE_PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Mouse', price: 25 },
  { id: 3, name: 'Keyboard', price: 75 },
  { id: 4, name: 'Monitor', price: 299 },
];

export default function App() {
  // ==========================================
  // 1. LOGIQUE DU TODO APP
  // ==========================================
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
  ]);

  const handleAddTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  // ==========================================
  // 2. LOGIQUE DU SHOPPING CART
  // ==========================================
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // ==========================================
  // 3. AFFICHAGE DE L'APPLICATION (RENDU)
  // ==========================================
  return (
    <div>
      <div className="app-container" style={{ textAlign: 'center', backgroundColor: '#34495e', color: 'white' }}>
        <h1>🚀 React Lab 2 </h1>
        <p>By ADEM HMILA </p>
      </div>

      {/* --- Section Todo App --- */}
      <div className="app-container">
        <h2>📝 My Todo App</h2>
        <TodoForm onAdd={handleAddTodo} />
        <TodoStats total={todos.length} completed={completedCount} />
        <TodoList todos={todos} onDelete={handleDeleteTodo} onToggle={handleToggleTodo} />
      </div>

      {/* --- Section Shopping Cart --- */}
      <div className="app-container">
        <h2>🛒 Shopping Cart (Complex State)</h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <ProductList products={AVAILABLE_PRODUCTS} onAdd={addToCart} />
          </div>
          <div style={{ flex: 1, minWidth: '250px', backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
            <ShoppingCart cart={cart} onRemove={removeFromCart} />
            <Checkout cart={cart} />
          </div>
        </div>
      </div>

      {/* --- Section Autres Exercices --- */}
      <div className="app-container">
        <h2>⚙️ Other Lab Exercises</h2>
        
        <h3>Calculator</h3>
        <Calculator />
        <hr style={{ margin: '20px 0', border: '1px solid #eee' }} />
        
        <h3>Thermostat</h3>
        <Thermostat />
        <hr style={{ margin: '20px 0', border: '1px solid #eee' }} />
        
        <h3>Fruit Basket</h3>
        <FruitBasket />
      </div>
      
    </div>
  );
}