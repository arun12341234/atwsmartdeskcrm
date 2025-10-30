import React from 'react';

// Layout for authentication pages (Login, Register).
// It applies a background and centers the child content.
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* Auth content (login/register form) is centered here */}
      {children}
    </div>
  );
}
