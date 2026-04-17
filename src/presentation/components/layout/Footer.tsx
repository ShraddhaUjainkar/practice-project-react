export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-600">
      <p>© {year} ReactProject • Demo UI</p>
    </footer>
  );
}

