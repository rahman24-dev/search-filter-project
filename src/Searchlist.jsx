import React from 'react'
import './style.css'
import {users} from './Data'
import { useState } from 'react'

function Searchlist() {

    const [query, setQuery] = useState("")

    const FilteredUsers = users.filter((user) =>
        user.toLowerCase() .includes(query.toLowerCase()))

  return (
    <div className='Search-container'>
        <input type="text"
        placeholder="Search..." 
        className='search-input'
        value={query}
        onChange={(e)=> setQuery(e.target.value)}
        />

        <ul className='list'>
          {FilteredUsers.length > 0 ? (
            FilteredUsers.map((item , index)=> (
              <li key={index} className='list-item'>
                {item}
              </li>
            ))
          ):
          (
            <p className='no-result'>No Result Found</p>
          )}
        </ul>


    </div>

    

  )
}

export default Searchlist