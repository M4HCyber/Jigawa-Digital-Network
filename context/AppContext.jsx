import { createContext, useContext, useReducer } from "react";

const initialState = {
  isDark: false,
  isMobileNavOpen: false,
  homeEventDropDownValue: "all",
  currentEventHomePage: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "app/dark":
      return {
        ...state,
        isDark: action.payload,
      };

    case "app/openNav":
      return {
        ...state,
        isMobileNavOpen: action.payload,
      };

    case "app/homeEventDropDown":
      return {
        ...state,
        homeEventDropDownValue: action.payload,
        currentEventHomePage: 0,
      };

    case "app/paginatedHomeEvent":
      return {
        ...state,
        currentEventHomePage: state.currentEventHomePage + action.payload,
      };
    default:
      throw new Error("Unknown action");
  }
}

const AppContext = createContext();

function AppProvider({ children }) {
  const [
    { isDark, isMobileNavOpen, homeEventDropDownValue, currentEventHomePage },
    dispatch,
  ] = useReducer(reducer, initialState);

  const itemsPerPage = 3;
  const startIndex = currentEventHomePage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return (
    <AppContext.Provider
      value={{
        isDark,
        dispatch,
        isMobileNavOpen,
        homeEventDropDownValue,
        currentEventHomePage,
        startIndex,
        endIndex,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

function useApp() {
  const context = useContext(AppContext);
  if (context === undefined)
    throw new Error("AppCOntxt was accessed out the AppProvider");
  return context;
}

/* eslint-disable react-refresh/only-export-components */
export { AppProvider, useApp };

//   const [currentPage, setCurrentPage] = useState(0);

//   const handleNext = () => {
//     if (endIndex < sortedItem.length) {
//       setCurrentPage((prev) => prev + 1);
//     }
//   };

//   const handlePrev = () => {
//     if (currentPage > 0) {
//       setCurrentPage((prev) => prev - 1);
//     }
//   };
