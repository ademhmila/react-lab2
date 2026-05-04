import { useState } from 'react';

export default function ShoppingList() {
  const [items, setItems] = useState(['Milk', 'Bread', 'Eggs']);

  const addRandomItem = () => {
    const randomItems = ['Cheese', 'Juice', 'Apples', 'Coffee', 'Pasta'];
    const random = randomItems[Math.floor(Math.random() * randomItems.length)];
    setItems([...items, random]);
  };

  const removeLastItem = () => {
    setItems(items.slice(0, -1));
  };

  return (
    <div>
      <h2>Shopping List</h2>
      <button onClick={addRandomItem}>Add Random Item</button>
      <button onClick={removeLastItem}>Remove Last Item</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}