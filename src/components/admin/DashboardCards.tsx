import React from 'react';

export const DashboardCards = ({ title, value }: { title: string, value: string | number }) => (
  <div className="bg-white p-6 rounded shadow border">
    <h3 className="text-gray-500">{title}</h3>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);
