import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Sidenav = () => {
  return (
    <div className='w-[20%] h-full border-r-2 border-zinc-400 p-10'>
        <h1 className='text-xl text-white font-nold'>
            <i className=" text-[#6556CD] ri-tv-fill mr-2"></i>
             <span className='text-xl font-bold bg-linear-to-r from-[#d62121] via-[#20c852] to-[#3437e5] bg-clip-text text-transparent'>NetPrime</span>
        </h1>
        <nav className='flex flex-col text-zinc-400 text-xl gap-3'>
            <h1 className='text-white font-semibold text-xl text-center mt-10 mb-5 mr-12'>New Feeds</h1>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-fire-fill"></i>Trending</Link>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-bard-fill"></i>Popular</Link>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-movie-2-fill"></i>Movies</Link>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-tv-2-fill"></i>Tv Shows</Link>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-team-fill"></i>People</Link>
        </nav>

        <hr className='border-none h-px bg-zinc-400 mt-4' />

        <nav className='flex flex-col text-zinc-400 text-xl gap-3'>
            <h1 className='text-white font-semibold text-xl text-center mt-5 mb-2 mr-8'>Website Information</h1>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-information-2-fill"></i>About</Link>
            <Link className='hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3'><i className="mr-2 ri-phone-fill"></i>Contact</Link>
        </nav>

    </div>
  )
}

export default Sidenav