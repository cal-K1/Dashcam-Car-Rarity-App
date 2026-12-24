export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 text-white py-8 mt-auto">
      <div className="text-center text-sm text-gray-400">
        &copy; {year} UK Card Rarity App. Built with precision.
      </div>
    </footer>
  );
}