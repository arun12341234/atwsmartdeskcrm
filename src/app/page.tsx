import React from 'react';
import Link from 'next/link';
import { LogIn, ArrowRight } from 'lucide-react';

// The application's landing page
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="text-center max-w-2xl bg-white p-8 sm:p-12 rounded-2xl shadow-2xl border border-gray-100">
        {/* Placeholder for Logo/App Name */}
        <h1 className="text-5xl font-extrabold tracking-tight text-primary-600 mb-4">
          SmartDesk CRM
        </h1>
        
        {/* Tagline */}
        <p className="text-xl text-gray-700 mb-8 font-light">
          The AI-Powered platform to manage customers, conversations, and workflows in real-time.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login" passHref>
            <button className="flex items-center justify-center gap-2 px-8 py-3 text-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition duration-150 shadow-md hover:shadow-lg w-full sm:w-auto">
              <LogIn className="w-5 h-5" />
              Log In
            </button>
          </Link>
          <Link href="/register" passHref>
            <button className="flex items-center justify-center gap-2 px-8 py-3 text-lg font-semibold text-primary-600 bg-white border border-primary-300 hover:bg-primary-50 rounded-lg transition duration-150 w-full sm:w-auto">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>

      {/* Footer / Copyright */}
      <footer className="mt-10 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} SmartDesk, Inc.
      </footer>
    </main>
  );
}
