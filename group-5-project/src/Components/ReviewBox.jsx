
import React, {useState} from 'react'
import StarRating from './StarRating'
import './ReviewBox.css'

const ReviewBox = () => {

    const [review, setReview] = useState('')
    const [rating, setRating] = useState(0)

//validate review is not empty
const handleSubmit = () => {
    if(!ReviewBox.trim() || rating === 0) {
        alert('Please leave a review and rating!')
        return
    }

console.log('Review submitted: ', {review, rating})

//Clear review and rating after submission
setReview('')
setRating(0)
alert('Thank you for submitting your review!')
}

return (
    <div className='review-box'>
        <h2 className='review-title'>Leave a Review</h2>

        <StarRating rating={rating} setRating={setRating} /> 

        <textarea
        className='review-input'
        placeholder='Write review here: '
        value={review}
        onChange={(event) => setReview(event.target.value)}
        />


        <button className='submit-button' onClick={handleSubmit}>
            Submit Review
        </button>
    </div>
)
}

export default ReviewBox

