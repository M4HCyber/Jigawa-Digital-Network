import { useApp } from "../../context/AppContext";

function DropDownFilter() {
  const { homeEventDropDownValue, dispatch } = useApp();

  function handleClick(e) {
    dispatch({
      type: "app/homeEventDropDown",
      payload: e.target.value,
    });
    
  }
  console.log(homeEventDropDownValue);
  return (
    <select
      onClick={handleClick}
      className="h-[2.5rem] rounded-[10px] border-[1px] border-border-subtle px-3 font-figtree outline-none"
    >
      <option value="this-week">This Week</option>
      <option value="all">All Events</option>
      <option value="next-30-days">Upcoming (next 30 days)</option>
      <option value="this-month">This month</option>
      <option value="custom">Custom Range</option>
    </select>
  );
}

export default DropDownFilter;
