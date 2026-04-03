import { AdminSidebar } from '../../components/admin/AdminSidebar';

export const AdminPagePlaceholder = ({ title }: { title: string }) => (
  <div className="flex">
    <AdminSidebar />
    <div className="flex-grow p-6">
      <h1 className="text-2xl font-bold mb-6">{title}</h1>
      <p>This is the {title} page.</p>
    </div>
  </div>
);
