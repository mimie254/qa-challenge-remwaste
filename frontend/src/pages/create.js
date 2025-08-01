// frontend/src/pages/Create.js
import React, { useState } from 'react';

const Create = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:5000/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage('Item created successfully');
    } else {
      setMessage(data.message || 'Creation failed');
    }
  };

  return (
    <div>
      <h2>Create Item</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default Create;
