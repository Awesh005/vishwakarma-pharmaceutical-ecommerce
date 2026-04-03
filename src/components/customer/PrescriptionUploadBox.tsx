import React from 'react';

export const PrescriptionUploadBox = () => (
  <div className="border-2 border-dashed p-8 text-center">
    <p>Drag & drop prescription or click to upload</p>
    <input type="file" className="mt-4" />
  </div>
);
