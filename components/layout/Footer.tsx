export default function Footer() {
  return (
    <footer className="w-full border-t border-border mt-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-5 lg:px-6 py-4 flex items-center justify-center text-center text-muted text-sm font-sans">
        <p>Copyright &copy; {new Date().getFullYear()} Najmul Huda. All rights reserved.</p>
      </div>
    </footer>
  );
}
