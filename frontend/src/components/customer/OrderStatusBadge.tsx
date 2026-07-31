import React from 'react';

export const OrderStatusBadge = ({ status }: { status: string }) => (
  <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs font-semibold">
    {status}
  </span>
);
