import { useState } from 'react';

export default function PreferencesForm() {
  const [username, setUsername] = useState('');
  const [color, setColor] = useState('Red');
  const [subscribe, setSubscribe] = useState(false);
  const [source, setSource] = useState('');

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div>
        <label>Username: </label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div>
        <label>Favorite Color: </label>
        <select value={color} onChange={(e) => setColor(e.target.value)}>
          <option value="Red">Red</option>
          <option value="Green">Green</option>
          <option value="Blue">Blue</option>
        </select>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} />
          Subscribe to newsletter
        </label>
      </div>
      <div>
        <p>How did you hear about us?</p>
        {['Friend', 'Google', 'Social Media', 'Other'].map(option => (
          <label key={option}>
            <input type="radio" name="source" value={option} checked={source === option} onChange={(e) => setSource(e.target.value)} /> 
            {option}
          </label>
        ))}
      </div>
      <div style={{ marginTop: '20px', padding: '10px', border: '1px solid gray' }}>
        <p>Username: {username}</p>
        <p>Color: {color}</p>
        <p>Subscribe: {subscribe ? 'Yes' : 'No'}</p>
        <p>Source: {source}</p>
      </div>
    </form>
  );
}