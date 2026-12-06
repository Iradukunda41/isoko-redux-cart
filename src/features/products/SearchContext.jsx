
import { createContext, useContext, useState } from "react"

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [search, setSearch] = useState("")
 // The SearchProvider component creates a context for managing the search state in the application. It uses the useState hook to maintain the current search query and provides this state along with a setter function to its children components through the SearchContext.Provider.
  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  return useContext(SearchContext)
}
