import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { getApi } from '../util/helper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

const homeImage = [
    {
        id: 1,
        url: 'https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993815/pexels-bluerhinomedia-4525178_auaaoj.jpg'
    },
    {
        id: 2,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993645/pexels-moonselenic-3767442_y0ujyx.jpg"
    },
    {
        id: 3,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993721/pexels-olgalioncat-7245366_ctuili.jpg"
    },
    {
        id: 4,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993610/pexels-hemi-rahmadani-282190547-13021535_s0jjuj.jpg"
    },
    {
        id: 3,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993621/pexels-ilya-shakir-1278798-2440471_fd6yrf.jpg"
    },

    {
        id: 5,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993565/pexels-construccion-total-2464540-5579584_y0mcf2.jpg"
    },
    {
        id: 6,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993475/pexels-athena-2323080_e53qvn.jpg"
    },
    {
        id: 7,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993335/pexels-cardoso-lopes-lopes-2017574706-30237526_krgowa.jpg"
    },
    {
        id: 8,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1765993521/pexels-mahmoud-zakariya-2154822140-34281362_rrvvcd.jpg"
    }
]
function Swipper() {
    const [carouselItems, setCarouselItems] = useState([]);
    const [loadedImages, setLoadedImages] = useState({});

    useEffect(() => {
        setCarouselItems(homeImage);
    }, []);

    const handleImageLoad = (imageId) => {
        setLoadedImages(prev => ({
            ...prev,
            [imageId]: true
        }));
    };

    const handleImageError = (imageId) => {
        console.error(`Failed to load image with ID: ${imageId}`);
        // Optionally set a fallback image or hide the slide if loading fails
        setLoadedImages(prev => ({
            ...prev,
            [imageId]: false
        }));
    };

    return (
        <div className='bg-white w-full h-[50vh] py-2 px-4 flex justify-center items-center'>
            <div className='w-full md:w-[70%] lg:w-[80%] shadow-gray-100 shadow-2xl rounded-[8px] flex justify-center items-center relative'>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={30}
                    loop={true}
                    speed={800}
                    effect={'slide'}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={{
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    }}
                    modules={[Pagination, Navigation, Autoplay]}
                    className="mySwiper"
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 30,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 30,
                        },
                    }}
                >
                    {carouselItems.map((image) => (
                        // <SwiperSlide
                        //     key={image.id}
                        //     className='flex justify-center bg-white rounded-[8px] relative'
                        // >
                        //     {(!loadedImages[image.id] || loadedImages[image.id] === undefined) && (
                        //         <div className="inset-0 flex items-center justify-center  rounded-[8px]">
                        //             <span className="text-gray-500 text-lg font-medium flex items-self-center justify-self-center">Loading...</span>
                        //         </div>
                        //     )}
                        //     <img
                        //         src={image.url}
                        //         alt={`Slide ${image.id}`}
                        //         onLoad={() => handleImageLoad(image.id)}
                        //         onError={() => handleImageError(image.id)}
                        //         className={`object-cover w-full h-[45vh] rounded-[8px] ${loadedImages[image.id] === false ? 'hidden' : ''}`}
                        //     />
                        // </SwiperSlide>
                        <SwiperSlide
                            key={image.id}
                            className="flex justify-center items-center bg-white rounded-[8px] relative"
                        >
                            {(!loadedImages[image.id] || loadedImages[image.id] === undefined) && (
                                <div className="inset-0 flex items-center justify-center rounded-[8px]">
                                    <span className="text-gray-500 text-lg font-medium">
                                        Loading...
                                    </span>
                                </div>
                            )}

                            <img
                                src={image.url}
                                alt={`Slide ${image.id}`}
                                onLoad={() => handleImageLoad(image.id)}
                                onError={() => handleImageError(image.id)}
                                className={`object-cover w-full h-[45vh] rounded-[8px] ${loadedImages[image.id] === false ? 'hidden' : ''
                                    }`}
                            />
                        </SwiperSlide>

                    ))}
                </Swiper>

                {/* Navigation Arrows */}
                <div className="swiper-button-prev absolute left-0 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer text-2xl text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70"></div>
                <div className="swiper-button-next absolute right-0 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer text-2xl text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70"></div>
            </div>
        </div >
    );
}

export default Swipper;