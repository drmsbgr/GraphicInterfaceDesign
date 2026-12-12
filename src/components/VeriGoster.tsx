// src/components/VeriGoster.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import { type RootState } from '../app/store';


const VeriGoster: React.FC = () => {
  const name = useSelector((state: RootState) => state.user.name);

  return (
    <div>
      <h2>Girilen İsim:</h2>
      <p>{name || 'Henüz bir isim girilmedi.'}</p>
    </div>
  );
};

export default VeriGoster;
