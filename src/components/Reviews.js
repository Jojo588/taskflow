import React from 'react'
import { motion } from "framer-motion";
import john_doe from '../components/user-profiles/istockphoto-1497142422-612x612.jpg'
import sandra_smith from '../components/user-profiles/istockphoto-1398385367-612x612.jpg'
import ellen_walsh from '../components/user-profiles/istockphoto-1437816897-612x612.jpg'
const Reviews = () => {
    const userReviews = [
        {
            id: 1,
            name: 'John Doe',
            userImage:john_doe,
            title:'Head of Customer Experience at FinTech Global',
            comment:"This app has completely transformed how I manage my day. I love the simple interface and reminders. I never miss a deadline anymore!"
        },
        {
            id: 2,
            name: 'Sandra smith',
            userImage:sandra_smith,
            title:'Director of Operations at EcoHome Solutions',
            comment:"I’ve tried so many task managers, but this one strikes the perfect balance between easy to use and powerful. The recurring tasks feature is a game-changer."
        },
        {
            id: 3,
            name: 'ellen Walsh',
            userImage:ellen_walsh,
            title:'Student at Havard University',
            comment:"As a student, this app helps me stay on top of assignments and personal goals. It feels like having a personal assistant in my pocket."
        }
    ]

  return (
    <div className='reviews-container'>
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="py-16 px-6 max-w-6xl mx-auto"
        >
        <h1>
            what our clients say
        </h1>
        <h3>hear directly from satisfied partners</h3>
        <p className='reviews-container-paragraph'>
            Our task app is designed to make your life simpler and more productive. But don’t just take our word for it, here’s what our users have to say. From students to professionals, people across the globe are using this app to stay on top of their tasks, meet deadlines, and achieve more.
        </p>

    <div className='user-box'>
    {userReviews.map((reviews,index)=>{
        return(
            <div key={index} className='user-comment-section'>
                <div className='comment-section-head'>
                <span className='quote'>"</span>
                <span className='stars'>
                &#9733;&#9733;&#9733;&#9733;&#9733;
                </span>
                </div>
                <p className='comments'>
                    {reviews.comment}
                </p>
                <div className='user-details'>
                    <img src={reviews.userImage} alt="user's profile"/>
                    <div>
                        <h3>{reviews.name}</h3>
                        <p>{reviews.title}</p>
                    </div>
                </div>
            </div>
        )
    })}
    </div>
    </motion.section>
    </div>
  )
}

export default Reviews