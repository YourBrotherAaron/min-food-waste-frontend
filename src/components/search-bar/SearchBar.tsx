import { useState } from 'react'
import './SearchBar.scss'

interface SearchBarProps {
  onSearch: (query: string) => void
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("")

  function handleSubmit() {
    onSearch(query)
  }

  return (
    <div className='search-bar'>
    
        <input 
          type='text' 
          placeholder='Search recipes...' 
          className='search-bar-input'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        >
        </input>
        <button className='search-bar-button' onClick={handleSubmit}>
            search
        </button>
    </div>
  )
}

export default SearchBar