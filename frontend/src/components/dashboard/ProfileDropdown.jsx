
import { useState } from "react";

function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">

      {/* Profile Capsule Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center px-2 py-1 gap-3 hover:bg-slate-100 rounded-xl bg-white transition-colors cursor-pointer"
      >
        <img
          src="/docs/images/people/profile-picture-5.jpg"
          alt="Profile"
          className="h-10 w-10 rounded-full object-cover"
        />

        <div className="text-left">
          <p className="text-sm font-semibold text-gray-900">
            Aminah Shah
          </p>
          <p className="text-sm text-gray-500">
            aminah@gmail.com
          </p>
        </div>

        <svg
          className={`ml-3 h-4 w-4 text-gray-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            d="m19 9-7 7-7-7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-gray-200 bg-white shadow-xl">

          <ul className="p-2 text-sm font-medium text-gray-700">

            {/* Account */}
            <li>
              <button
                type="button"
                className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-gray-100 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    d="M20 21a8 8 0 0 0-16 0m8-10a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Account
              </button>
            </li>

            {/* Settings */}
            <li>
              <button
                type="button"
                className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-gray-100 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0-12v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Settings
              </button>
            </li>

            {/* Sign Out */}
            <li className="mt-2 border-t border-gray-200 pt-2">
              <button
                type="button"
                className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-red-600 hover:bg-red-50 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    d="M10 17l5-5-5-5m5 5H3m9-9h5a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Sign out
              </button>
            </li>

          </ul>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;
