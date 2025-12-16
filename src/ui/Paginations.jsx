// import { interval } from "date-fns";
import { useEffect } from "react";

function Paginations({ onSetCurrentPage, totalPages, currentPage }) {
  useEffect(() => {
    let direction = 1;
    function pageToggle() {
      onSetCurrentPage((prevPage) => {
        if (prevPage === totalPages - 1) direction = -1;
        if (prevPage === 0) direction = 1;
        return prevPage + direction;
      });
    }
    setInterval(pageToggle, 5000);
    return () => clearInterval(pageToggle);
  }, [onSetCurrentPage, totalPages]);
  return (
    <div className="-mt-10 flex w-full items-center justify-center gap-2">
      {Array.from({ length: totalPages }).map((_, index) => {
        return (
          <button
            key={index}
            onClick={() => onSetCurrentPage(index)}
            className={`h-3 w-3 rounded-round transition ${index === currentPage ? "bg-primary" : "bg-grey-400-muted"} px-1`}
          />
        );
      })}
    </div>
  );
}

export default Paginations;
