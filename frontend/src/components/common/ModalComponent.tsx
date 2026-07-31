import React from 'react';

export const ModalComponent = ({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-lg">
        <button onClick={onClose} className="float-right">Close</button>
        {children}
      </div>
    </div>
  );
};
