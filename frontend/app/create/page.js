'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });

    if (res.ok) {
      router.push('/');
    } else {
      alert('Failed to create item');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Create New Item</h1>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title" // Needed for Cypress
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Description" // Needed for Cypress
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
