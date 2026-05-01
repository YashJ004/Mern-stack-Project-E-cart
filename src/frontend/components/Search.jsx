import React from 'react'
import Button from '@mui/material/Button';
import { IoSearchSharp } from "react-icons/io5";

const Search = () => {
  return (
    <div className='searchBox w-full h-[50px] bg-gray-200 flex items-center px-3 rounded'>
      <input
        className='w-full bg-transparent outline-none'
        type="text"
        placeholder='Search for products'
      />
      <Button className='w-[35px] h-[35px] rounded-full'><IoSearchSharp className='w-auto text-[22px]' />
</Button>
    </div>
  )
}

export default Search