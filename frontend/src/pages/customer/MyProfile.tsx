import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PageIntro } from '../../components/common/PageIntro';
import { updateCustomer } from '../../firebase/firestore';
import { getAuth, updatePassword as updateFirebasePassword } from 'firebase/auth';

export const MyProfile = () => {
  const { user } = useAuth();
  const [profileForm, setProfileForm] = useState({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    address: user?.address ?? '',
  });
  const [passwordForm, setPasswordForm] = useState({ password: '', confirmPassword: '' });

  const handleProfileSave = async () => {
    if (!profileForm.name.trim() || !user) return;
    try {
      await updateCustomer(user.id, profileForm);
      alert('Profile updated successfully!');
    } catch (e) {
      console.error(e);
      alert('Failed to update profile.');
    }
  };

  const handlePasswordSave = async () => {
    if (!passwordForm.password.trim() || passwordForm.password !== passwordForm.confirmPassword) return;
    try {
      const auth = getAuth();
      if (auth.currentUser) {
        await updateFirebasePassword(auth.currentUser, passwordForm.password);
        alert('Password updated successfully!');
        setPasswordForm({ password: '', confirmPassword: '' });
      }
    } catch (e: any) {
      console.error(e);
      alert(e.message || 'Failed to update password.');
    }
  };

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="My Profile"
        title="Manage your account."
        description="View and update personal details, delivery address, and password from one place."
      />

      <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="story-card p-6 md:p-8">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Profile Details</h2>
          <div className="mt-5 grid gap-4">
            <input
              value={profileForm.name}
              onChange={(event) => setProfileForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Full name"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <input
              value={user?.email ?? ''}
              readOnly
              className="rounded-[22px] border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-4 text-sm text-[var(--text-muted)] outline-none"
            />
            <input
              value={profileForm.phone}
              onChange={(event) => setProfileForm((current) => ({ ...current, phone: event.target.value }))}
              placeholder="Phone number"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <textarea
              value={profileForm.address}
              onChange={(event) => setProfileForm((current) => ({ ...current, address: event.target.value }))}
              rows={4}
              placeholder="Default address"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <button type="button" onClick={handleProfileSave} className="button-primary w-fit">
              Save Profile
            </button>
          </div>
        </div>

        <div className="story-card p-6 md:p-8">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Change Password</h2>
          <div className="mt-5 grid gap-4">
            <input
              type="password"
              value={passwordForm.password}
              onChange={(event) => setPasswordForm((current) => ({ ...current, password: event.target.value }))}
              placeholder="New password"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <input
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(event) => setPasswordForm((current) => ({ ...current, confirmPassword: event.target.value }))}
              placeholder="Confirm password"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <button type="button" onClick={handlePasswordSave} className="button-primary w-fit">
              Update Password
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
