import React from 'react'

function About() {
    return (
        <div id="about" className='min-h-[50vh] bg-zinc-950 p-4' style={{ scrollMarginTop: '17vh' }}>
            <div className='flex flex-col items-center bg-lime-900/50 backdrop-blur-lg h-[50vh] w-full rounded-[10px] text-white text-center pt-4 space-y-2'>
                <h1 className='font-[900] text-gray-300 text-[22px]'>About Us</h1>
                <div className='w-[50%] bg-white h-[1px] flex justify-self-center'></div>
                <p className='w-full sm:w-[70%] text-justify sm:text-center justify-center text-[16px] sm:text-[18px] md:text-[22px] leading-0 sm:leading-[3rem] text-gray-300 px-2'>GLO natural juices and smoothies was born out of a desire to serve natural and healthy juices options.
                    At GLO natural juices and smoothies we offer value and ensure our juices and smoothies have the nutritional consideration for your health and well-being.
                    Our juices, smoothies and parfait do not contain added sugars, artificial flavors, additives, and preservatives. Just natural goodness.
                </p>
            </div>
        </div>
    )
}

export default About
