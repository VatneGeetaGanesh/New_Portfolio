import React from "react";

export default function Footer() {
  return (
    <footer className="bg-secondary dark:bg-slate-900 text-gray-400 text-center py-6 mt-12">
      <p>© {new Date().getFullYear()}Geeta Vatne | All rights reserved</p>
    </footer>
  );
}
