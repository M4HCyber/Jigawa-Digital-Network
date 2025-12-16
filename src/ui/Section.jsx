function Section({ children, type }) {
  if (type === "colored") {
    return (
      <section className="grid items-center justify-between gap-10 bg-bg-grey-50 px-5 py-10 sm:py-20 md:px-10 md:py-16 lg:px-16 lg:py-20 xl:grid-cols-2 xl:gap-40 xl:px-32 xl:py-24 2xl:px-48">
        {children}
      </section>
    );
  }

  if (type === "colored-column") {
    return (
      <section className="flex flex-col gap-10 bg-bg-grey-50 px-5 py-10 sm:py-20 md:px-10 md:py-16 lg:px-16 lg:py-20 xl:px-32 xl:py-24 2xl:px-48">
        {children}
      </section>
    );
  }

  if (type === "surface-alt") {
    return (
      <section className="flex flex-col gap-10 bg-dark-surface-alt px-5 py-10 sm:py-20 md:px-10 md:py-16 lg:px-16 lg:py-20 xl:px-32 xl:py-24 2xl:px-48">
        {children}
      </section>
    );
  }

  if (type === "column") {
    return (
      <section className="flex flex-col gap-10 px-5 py-10 sm:py-20 md:px-10 md:py-16 lg:px-16 lg:py-20 xl:px-32 xl:py-20 2xl:px-48">
        {children}
      </section>
    );
  }

  return (
    <section className="lg:py-15 xl:py-18 grid items-start justify-between gap-12 px-5 py-10 sm:py-20 md:px-8 md:py-14 lg:grid-cols-2 lg:px-8 xl:gap-48 xl:px-20 2xl:px-40">
      {children}
    </section>
  );
}

export default Section;
