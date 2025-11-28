
import React, { useEffect, useState, useRef } from 'react';
import main from '../assets/image3.jpg';

function Front() {
    const [showText, setShowText] = useState(true);
    const textContainerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!textContainerRef.current) return;

            // Get the text container's position relative to viewport
            const containerRect = textContainerRef.current.getBoundingClientRect();

            // Check if the text container is still visible in the viewport
            const isContainerVisible = (
                containerRect.top < window.innerHeight &&
                containerRect.bottom > 0
            );

            setShowText(isContainerVisible);
        };

        // Use requestAnimationFrame for better performance
        const scrollHandler = () => requestAnimationFrame(handleScroll);

        window.addEventListener('scroll', scrollHandler, { passive: true });
        handleScroll(); // Set initial state

        return () => window.removeEventListener('scroll', scrollHandler);
    }, []);

    return (
        <div className="relative h-screen w-full">
            {/* This is the container we're tracking - it scrolls with the page */}
            <div
                ref={textContainerRef}
                className="grid absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
                <span
                    className={`text-white font-bold md:font-[700] lg:font-[900] text-[24px] sm:text-[26px] lg:text-[80px] z-10 whitespace-nowrap transition-opacity duration-300 ${showText ? 'opacity-100' : 'opacity-0'}`}
                >
                    Rent Konnect
                </span>
                <span className='text-white italic font-bold text-[12px] sm:text-[18px] w-[150%]'>...easing your housing problem...</span>
            </div>
            <img src={main} alt="Main" className="h-full w-full object-cover" />
        </div>
    );
}

export default Front;