function InputForm({ label, placeholder, name, description }) {
  if (description) {
    return (
      <div className="flex w-full flex-col gap-2">
        <label htmlFor={name}>
          <span>{label}</span>
        </label>
        <input
          type="text"
          name={name}
          id={name}
          placeholder={placeholder}
          className="w-full rounded-[0.5rem] border-[1px] border-border-muted px-4 py-2 placeholder:text-grey-400-muted"
        />
        <p className="text-xs">{description}</p>
      </div>
    );
  }
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={name}>
        <span>{label}</span>
      </label>
      <input
        type="text"
        name={name}
        id={name}
        placeholder={placeholder}
        className="w-full rounded-[0.5rem] border-[1px] border-border-muted px-4 py-2 placeholder:text-grey-400-muted"
      />
    </div>
  );
}

export default InputForm;
