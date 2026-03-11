import './SearchBar.css'

function SearchBar() {
  return (
    <div className='search-bar'>
    
        <input type='text' placeholder='Search recipes...' className='search-bar-input'>
        </input>
        <button className='search-bar-button button'>
            search
        </button>
    </div>
  )
}

export default SearchBar