export type FilterType = "All" | "Active" | "Done";

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export function FilterBar({ filter, onFilterChange }: FilterBarProps) {
  const filters: FilterType[] = ["All", "Active", "Done"];
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {filters.map((item) => (
        <button
          className={filter === item ? "filter-button active" : "filter-button"}
          key={item}
          type="button"
          aria-pressed={filter === item}
          onClick={() => onFilterChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
