function EventsDropDownFilter() {
  return (
    <select className="h-[2.5rem] rounded-[10px] border-[1px] border-border-subtle px-3 font-figtree outline-none max-lg:hidden">
      <option value="">All</option>
      <option value="">Training</option>
      <option value="">Networking</option>
      <option value="">Conference</option>
    </select>
  );
}

export default EventsDropDownFilter;
