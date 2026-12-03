import { Search } from "lucide-react"
import { useState } from "react"

function SearchBar({ onSearch }) {

const [city, setCity] = useState("")
function handleSubmit(e){
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city)
    setCity("")
}

    return (
        <form className="mb-4 flex gap-3" onSubmit={handleSubmit}>
            <input 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                type="text"
                placeholder="Enter city name..."
                className="bg-white flex-1 rounded-md px-4 py-3 text-gray-900 placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button className="bg-blue-500 text-white px-4 rounded-r-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <Search className="w-5 h-5 text-white" />
            </button>
        </form>
    )

}

export default SearchBar