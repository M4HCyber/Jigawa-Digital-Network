import { Link } from "react-router-dom";

function Button({ children, onClick, type, to, size }) {
  if (to && type === "hidden") {
    return (
      <Link
        to={to}
        className="flex size-fit h-[2.5rem] items-center rounded-[10px] bg-primary px-7 text-white-foreground hover:bg-primary-hover max-sm:hidden"
      >
        {children}
      </Link>
    );
  }

  if (type === "secondary" && size === "small") {
    return (
      <button
        onClick={onClick}
        className="inherit size-fit h-[2.5rem] rounded-[10px] border-[1px] border-border-subtle bg-bg-surface px-4 text-sm text-grey-700-secondary"
      >
        {children}
      </button>
    );
  }

  if (type === "secondary") {
    return (
      <Link
        to={to}
        onClick={onClick}
        className="inherit flex size-fit h-[2.5rem] items-center rounded-[10px] border-[1px] border-border-subtle bg-bg-surface px-7 text-grey-700-secondary"
      >
        {children}
      </Link>
    );
  }

  if (to && type === "input-submit") {
    return (
      <Link
        to={to}
        onClick={onClick}
        className="flex h-[2.5rem] items-center justify-center rounded-[10px] bg-primary px-7 text-white-foreground hover:bg-primary-hover"
      >
        {children}
      </Link>
    );
  }

  if (to && type === "center") {
    return (
      <Link
        to={to}
        onClick={onClick}
        className="m-auto flex size-fit h-[2.5rem] items-center rounded-[10px] bg-primary px-7 text-white-foreground hover:bg-primary-hover"
      >
        {children}
      </Link>
    );
  }

  if (to) {
    return (
      <Link
        to={to}
        className="flex size-fit h-[2.5rem] items-center rounded-[10px] bg-primary px-7 text-white-foreground hover:bg-primary-hover"
      >
        {children}
      </Link>
    );
  }

  if (type === "hidden") {
    return (
      <button
        onClick={onClick}
        className="size-fit h-[2.5rem] rounded-[10px] bg-primary px-7 text-white-foreground hover:bg-primary-hover"
      >
        {children}
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      className="size-fit h-[2.5rem] rounded-[10px] bg-primary px-7 text-white-foreground hover:bg-primary-hover"
    >
      {children}
    </button>
  );
}

export default Button;

// import { Link } from 'react-router-dom';

// function Button({ children, disabled, to, type, onClick }) {
//   const className =
//     'inline-block rounded-full bg-yellow-400 px-4 py-3 font-semibold text-sm uppercase tracking-wide text-stone-800 transition-colors duration-300 hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed sm:px-6 sm:py-4';
//   const base =
//     'inline-block rounded-full bg-yellow-400 font-semibold uppercase tracking-wide text-stone-800 transition-colors duration-300 hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed';
//   const styles = {
//     primary: base + ' px-4 py-3 md:px-6 md:py-4',
//     round: base + ' py-1 px-2.5 md:px-3.5 md:py-2 text-xm',
//     small: base + ' py-2 px-4 md:px-5 md:py-2.5 text-xm',
//     secondary:
//       'inline-bloc rounded-full border-2 border-stone-300 font-semibold uppercase tracking-wide text-stone-400 transition-colors text-xs duration-300 hover:bg-stone-300 hover:text-stone-800 focus:bg-stone-300 focus:text-stone-800 focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 disabled:cursor-not-allowed px-4 py-2.5 md:px-6 md:py-3.5',
//   };
//   if (to)
//     return (
//       <Link to={to} className={styles[type]}>
//         {children}
//       </Link>
//     );

//   if (onClick)
//     return (
//       <button className={styles[type]} disabled={disabled} onClick={onClick}>
//         {children}
//       </button>
//     );
//   return (
//     <button className={styles[type]} disabled={disabled}>
//       {children}
//     </button>
//   );
// }

// export default Button;
