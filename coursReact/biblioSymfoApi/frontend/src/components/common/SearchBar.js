import React from "react";
import './SearchBar.css'

const SearchBar = ({ value, onchange, placeholder = "Rechercher..."}) => {
    const handleInputChange = (e) => {
        onchange(e.target.value)
    }

    const clearSearch = () => {
        onchange('');
    }

    return (
        <div className="search-bar">
            <div className="search-input-container">
                <input type="text" value={value} onChange={handleInputChange} placeholder={placeholder} className="search-input" />
                {value && (
                    <button onClick={clearSearch} className="Clear-search-btn" type="button">
                        X
                    </button>
                )}
            </div>
        </div>
    )
}

export default SearchBar;