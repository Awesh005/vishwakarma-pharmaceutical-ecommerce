import { useState } from 'react';
import { seedDatabase } from '../../firebase/seed';

// (Assuming this button is exported or added inside AdminDashboard temporarily)
export const AdminSeederTool = () => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSeed = async () => {
    setLoading(true);
    const success = await seedDatabase();
    setDone(true);
    setLoading(false);
    if(success) {
      alert("Database seeded successfully!");
    } else {
      alert("Seeding failed or DB already has data.");
    }
  };

  return (
    <div className="rounded-[20px] bg-red-50 border border-red-200 p-6 my-6">
      <h3 className="font-bold text-red-800 text-lg">Developer Tool: Seed Database</h3>
      <p className="text-sm text-red-600 mb-4">Click to push mockData items to Firebase Firestore. Only do this once!</p>
      <button 
        onClick={handleSeed}
        disabled={loading || done}
        className="px-4 py-2 bg-red-600 text-white font-bold rounded-xl disabled:opacity-50"
      >
        {loading ? 'Uploading Data...' : (done ? 'Operation Completed' : 'Inject Mock Data')}
      </button>
    </div>
  );
};
