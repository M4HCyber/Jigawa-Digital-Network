function PopUpBox({ children }) {
  return (
    <div className="bg-overlay-dark absolute left-0 top-0 hidden h-dvh w-full items-center justify-center">
      <div>{children}</div>
    </div>
  );
}

export default PopUpBox;
