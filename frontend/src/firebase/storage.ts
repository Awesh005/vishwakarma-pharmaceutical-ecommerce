/**
 * Converts a file to a compressed base64 data URL.
 * Bypasses Firebase Storage CORS issues entirely.
 */
const compressToDataUrl = (file: File, maxWidth: number, quality: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      // If it's a PDF, just return the raw data URL (can't compress PDFs)
      if (file.type === 'application/pdf') {
        resolve(e.target?.result as string);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

export const uploadPrescriptionFile = async (file: File, _orderId: string): Promise<string> => {
  if (!file) throw new Error("No file provided");
  // Compress prescription image to base64 (max 800px, 80% quality)
  return compressToDataUrl(file, 800, 0.8);
};

export const uploadProductImage = async (file: File): Promise<string> => {
  if (!file) throw new Error("No file provided");
  // Compress product image to base64 (max 600px, 70% quality)
  return compressToDataUrl(file, 600, 0.7);
};
