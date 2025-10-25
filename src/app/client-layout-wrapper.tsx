"use client";

import { usePathname } from "next/navigation";
import Header from "./header";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideHeader = pathname === "/login"; // ✅ hide on login

  return (
    <>
      {!hideHeader && <Header />}

      <main className={`container mx-auto ${hideHeader ? "" : "py-8"}`}>
        {children}
      </main>

      {!hideHeader && (
        <footer className="bg-gradient-to-r from-yellow-500 to-orange-600 mt-12 text-white">
          <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm">
              © {new Date().getFullYear()} HRMS. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="hover:text-gray-200 text-sm">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-gray-200 text-sm">
                Terms of Service
              </a>
              <a href="/contact" className="hover:text-gray-200 text-sm">
                Contact
              </a>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}
