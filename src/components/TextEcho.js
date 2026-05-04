import { useState } from 'react';

export default function TextEcho() {
  const [text, setText] = useState('');
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

  return (
    <div>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something..."
      />
      <p>You typed: "{text}"</p>
      <p>Characters: {text.length}</p>
      <p>Words: {wordCount}</p>
    </div>
  );
}