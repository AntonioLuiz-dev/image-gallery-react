export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <h1>Galeria de Imagens</h1>
      <p>Projeto com JavaScript puro, filtros, modal e acessibilidade</p>

      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-pressed={darkMode}
        aria-label="Alternar tema claro e escuro"
      >
        {darkMode ? "☀️ Tema Claro" : "🌙 Tema Escuro"}
      </button>
    </header>
  );
}
