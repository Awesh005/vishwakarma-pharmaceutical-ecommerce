import React from 'react';

export const CartSidebar = ({ isOpen, items }: { isOpen: boolean, items: any[] }) => (
  <div className={`fixed right-0 top-0 h-full w-64 bg-white shadow p-4 ${isOpen ? 'block' : 'hidden'}`}>
    <h2 className="font-bold">Cart</h2>
    {items.map(item => <div key={item.id}>{item.name}</div>)}
  </div>
);
