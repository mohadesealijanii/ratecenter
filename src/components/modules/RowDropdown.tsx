interface RowDropdownProps {
  onSelect: (value: number) => void; // onSelect expects a number
}

export function RowDropdown({ onSelect }: RowDropdownProps) {
  return (
    <div className="text-black flex flex-col bg-white border border-sea shadow-xl rounded-md">
      {[10, 15, 20, 30, 50].map((val, i) => (
        <span
          key={i}
          onClick={() => onSelect(val)}
          className={`px-3 py-1 cursor-pointer hover:bg-ocean/20 ${i === 0 ? "rounded-t-md" : ""}`}
        >
          {val}
        </span>
      ))}
    </div>
  );
}
