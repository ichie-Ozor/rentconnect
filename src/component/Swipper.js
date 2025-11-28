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
        url: 'https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958860/pexels-pixabay-37347_yxte8c.jpg'
    },
    {
        id: 2,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958853/pexels-pixabay-259580_wed2gy.jpg"
    },
    {
        id: 3,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958849/pexels-dropshado-2251247_t71uxr.jpg"
    },
    {
        id: 4,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958846/pexels-fotoaibe-1743227_jt2fhe.jpg"
    },
    {
        id: 5,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958845/pexels-fotoaibe-1643383_tgvcus.jpg"
    },
    {
        id: 6,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958844/pexels-pixabay-276528_yygdyb.jpg"
    },
    {
        id: 7,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958840/pexels-fotoaibe-1668860_o3icae.jpg"
    },
    {
        id: 8,
        url: "https://res.cloudinary.com/djh5ctpvn/image/upload/v1762958839/pexels-pixabay-275484_oki6dq.jpg"
    }
]
function Swipper() {
    const [carouselItems, setCarouselItems] = useState([]);

    useEffect(() => {
        setCarouselItems(homeImage);
    }, [])

    // const fetchCarouselItems = () => {
    //     getApi('/product',
    //         (response) => {
    //             console.log(response.data.products, "response from carousel")
    //             const productItems = response.data.products
    //             const carouselList = productItems.filter((item) => item.category === "carousel");

    //             setCarouselItems(carouselList);
    //         },
    //         (err) => {
    //             console.error('Error fetching carousel items:', err);
    //             alert('Error fetching carousel items');
    //         },
    //         () => {
    //             console.log('Empty response from fetch carousel');
    //         }
    //     );
    // };
    // console.log(carouselItems, "carousel")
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
                        <SwiperSlide
                            key={image.id}
                            className='flex justify-center bg-white rounded-[8px]'
                        >
                            < img
                                src={image.url}
                                alt={`Slide ${image.id}`}
                                className="object-cover w-full h-[45vh] rounded-[8px]"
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