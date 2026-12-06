// A row of toggle buttons. The selected one has aria-pressed="true",
// which screen readers announce and the CSS uses for the filled style.
export default function FilterButtons({ options, selected, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter projects by category">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="filter-button"
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
