function SignupDropDown({ label, name }) {
  return (
    <div>
      <div className="flex w-full flex-col gap-2">
        <label htmlFor={name}>
          <span>{label}</span>
        </label>
        <select
          name={name}
          id={name}
          className="w-full rounded-[0.5rem] border-[1px] border-border-muted px-4 py-2"
        >
          <option value="select">Select Your Role</option>
          <option value="select">Student</option>
          <option value="select">Entrepreneur</option>
          <option value="select">Innovator</option>
        </select>
      </div>
    </div>
  );
}

export default SignupDropDown;
