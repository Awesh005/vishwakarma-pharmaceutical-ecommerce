import React from 'react';

export const AdminHeader = ({ title }: { title: string }) => (
  <header className="bg-white shadow p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold">{title}</h1>
    <div className="text-sm">Admin User</div>
  </header>
);
