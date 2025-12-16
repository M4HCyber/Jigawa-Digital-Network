function NewsFiltering() {
  return (
    <div className="flex w-fit gap-1 rounded-[5px] border-[1px] border-border-subtle px-[3px] py-[3px] font-semibold">
      <button className="rounded-[5px] bg-primary-600-link px-3 py-2 text-white-foreground">
        All
      </button>
      <button className="rounded-[5px] px-3 py-2 hover:bg-primary-600-link hover:text-white-foreground">
        Tech
      </button>
      <button className="rounded-[5px] px-3 py-2 hover:bg-primary-600-link hover:text-white-foreground">
        Business
      </button>
      <button className="rounded-[5px] px-3 py-2 hover:bg-primary-600-link hover:text-white-foreground">
        Policy
      </button>
      <button className="rounded-[5px] px-3 py-2 hover:bg-primary-600-link hover:text-white-foreground">
        Education
      </button>
    </div>
  );
}

export default NewsFiltering;
