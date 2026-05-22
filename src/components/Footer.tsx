export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-end gap-5">
        <a
          href="https://github.com/rahil110393"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/rahil-sharma/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="mailto:rahil.sharma11@gmail.com"
          className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
