function Checkbox({ label, name }) {
  return (
    <label htmlFor={name} className="flex items-center gap-2">
      <input
        type="checkbox"
        name={name}
        id={name}
        className="rounded border-gray-300 h-5 w-5 cursor-pointer border-[2px] outline-none checked:border-[1px] checked:border-primary-600-link checked:bg-primary-400-brand focus:ring-primary"
      />
      <span>{label}</span>
    </label>
  );
}

export default Checkbox;
