import React from 'react';

export const AddressForm = () => (
  <form className="space-y-4">
    <input type="text" placeholder="Street" className="w-full border p-2" />
    <input type="text" placeholder="City" className="w-full border p-2" />
    <input type="text" placeholder="Zip" className="w-full border p-2" />
  </form>
);
