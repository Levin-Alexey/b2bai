export default function App() {
  const source = './syndicode.html';
  return (
    <main className="fixed inset-0">
      <iframe src={source} title="Syndicode — главная страница" className="block h-full w-full border-0" />
      <a href={source} download="syndicode.html" lang="ru" className="absolute bottom-4 right-5 flex items-center gap-2 rounded-full bg-[#202127] px-4 py-2.5 text-sm font-medium text-white shadow-md ring-1 ring-white/25 transition-colors hover:bg-[#383a45] sm:bottom-6 sm:right-9">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
        Скачать HTML
      </a>
    </main>
  );
}
