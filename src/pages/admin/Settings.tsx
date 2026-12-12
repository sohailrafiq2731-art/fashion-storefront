import { useState } from "react";
import { Save, Store, Bell, ShieldCheck } from "lucide-react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#202020]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your store preferences.
        </p>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-center gap-3">
          <Store className="text-[#A66D70]" />
          <h2 className="text-lg font-semibold">Store Information</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Store Name</label>
            <input
              value="KISZARA"
              readOnly
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Currency</label>
            <input
              value="PKR"
              readOnly
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm"
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-center gap-3">
          <Bell className="text-[#A66D70]" />
          <h2 className="text-lg font-semibold">Notifications</h2>
        </div>

        <div className="space-y-5">
          <label className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Admin Notifications</p>
              <p className="text-xs text-gray-500">
                Receive notifications in the admin panel.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="h-5 w-5 accent-[#A66D70]"
            />
          </label>

          <label className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Email Alerts</p>
              <p className="text-xs text-gray-500">
                Enable email notification preferences.
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="h-5 w-5 accent-[#A66D70]"
            />
          </label>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[#A66D70]" />
          <div>
            <h2 className="text-lg font-semibold">Security</h2>
            <p className="mt-1 text-sm text-gray-500">
              Account security settings are managed through authentication.
            </p>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          disabled
          className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-300 px-5 py-3 text-sm font-medium text-gray-600"
          title="Backend settings API is not available"
        >
          <Save size={16} />
          Save Settings (Unavailable)
        </button>
      </div>
    </div>
  );
}