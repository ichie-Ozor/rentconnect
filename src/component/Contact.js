import React from 'react'

function Contact() {
    return (
        <div id="contact" className='min-h-[50vh] bg-zinc-950 p-4' style={{ scrollMarginTop: '17vh' }}>
            <div className='bg-white/80 backdrop-blur-xl rounded-[10px] text-black h-[40vh] w-full flex flex-col items-center justify-center'>
                <span className='text-[14px] sm:text-[26px] font-[900]'>Contact</span>
                <span className='text-[14px] sm:text-[22px] font-bold'>Address: 5/30 Clyde Road </span>
                <span className='text-[14px] sm:text-[22px] font-bold'>Phone: 0226440729</span>
                <span className='text-[14px] sm:text-[22px] font-bold'>Email: glonaturaljuicesandsmoothies@gmail.com</span>
            </div>
        </div>
    )
}

export default Contact
