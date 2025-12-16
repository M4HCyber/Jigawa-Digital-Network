function OTPInput() {
  return (
    <input
      placeholder="0"
      type="text"
      name="number"
      id="number"
      max="1"
      className="flex w-14 items-center justify-center rounded-[0.5rem] border-[1px] border-border-muted px-4 py-2 text-3xl font-bold text-primary outline-primary-600-link placeholder:text-3xl"
    />
  );
}

export default OTPInput;
