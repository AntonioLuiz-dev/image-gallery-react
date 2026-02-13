export default function Filters({ activeFilter, onFilter }) {
  const filters = [
    { label: "Todas", value: "all" },
    { label: "Natureza", value: "nature" },
    { label: "Animais", value: "animals" },
    { label: "Cidade", value: "city" },
  ];

  return (
    <section
      className="filters"
      role="navigation"
      aria-label="Filtros de categoria"
    >
      {filters.map((filter) => (
        <button
          key={filter.value}
          className={activeFilter === filter.value ? "active" : ""}
          onClick={() => onFilter(filter.value)}
          aria-pressed={activeFilter === filter.value}
        >
          {filter.label}
        </button>
      ))}
    </section>
  );
}
