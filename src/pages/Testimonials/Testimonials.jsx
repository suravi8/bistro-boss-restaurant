import React, { useEffect } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { useState } from 'react';
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'


export default function Testimonials() {
    const [reviews,setReviews] = useState([]);

    useEffect(()=>{
        fetch('reviews.json')
        .then(res => res.json())
        .then(data => setReviews(data))
    },[])
  return (
    <div>
        <SectionTitle heading={"---What Our Clients Say---"}
                subHeading={"TESTIMONIALS"}>
        </SectionTitle>
        <div>
            <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
                {
                    reviews.map(review =><SwiperSlide
                        key={review._id}
                    >
                        <div className='flex flex-col items-center mx-24 my-16 '>
                            <Rating
                                style={{ maxWidth: 180 }}
                                value={review.rating}
                                readOnly
                                />
                            <p className='mt-10'>{review.details}</p>
                            <h3 className='text-2xl text-orange-400 font-bold'>
                                {review.name}
                            </h3>
                        </div>
                    </SwiperSlide>)
                }
            </Swiper>
        </div>
    </div>
  )
}
