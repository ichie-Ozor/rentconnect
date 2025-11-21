import React from 'react'
import a from '../assets/menu1.png'
import b from '../assets/menu2.png'
import c from '../assets/menu3.png'
import d from '../assets/menu4.png'

function Menu() {
    return (
        <div id="menu" className='min-h-[50vh] h-auto bg-blue-100 p-4 flex  justify-center' style={{ scrollMarginTop: '17vh' }}>
            <div className='bg-gray-100 w-[90%] min-h-[45vh] h-auto rounded-[10px] grid  px-4'>
                <div className='font-bold text-[20px] justify-self-center'>Menu</div>
                <div className=' rounded-[10px] w-full h-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 justify-center'>
                    <img src={a} alt='' className='h-[40vh] sm:h-[60vh] w-full rounded-[10px] shadow shadow-gray-200 hover:shadow-lg hover:shadow-gray-400 transition duration-200' />
                    <img src={b} alt='' className='w-full rounded-[10px] shadow shadow-gray-200 hover:shadow-lg hover:shadow-gray-400 transition duration-200' />
                    <img src={c} alt='' className='w-full rounded-[10px] shadow shadow-gray-200 hover:shadow-lg hover:shadow-gray-400 transition duration-200' />
                    <img src={d} alt='' className='w-full rounded-[10px] shadow shadow-gray-200 hover:shadow-lg hover:shadow-gray-400 transition duration-200' />
                </div>
            </div>
        </div>
    )
}

export default Menu
