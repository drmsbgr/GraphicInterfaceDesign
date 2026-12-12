// src/components/VeriGir.tsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setName } from '../features/user/userSlice';
import { type AppDispatch } from '../app/store';

const VeriGir: React.FC = () => {
  const [input, setInput] = useState('');
  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setName(input));
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="İsminizi girin"
      />
      <button type="submit">Kaydet</button>
    </form>
  );
};

export default VeriGir;
