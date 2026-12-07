import css from "./SearchBox.module.css";

export default function SearchBox({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      className={css.input}
      type="search"
      aria-label="Search notes"
      placeholder="Search notes"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
