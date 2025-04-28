// A reusable component which will display user reviews from the API

import React, {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import {Container, Typography, Box, Button} from '@mui/material'

export default function BookInfoPage() {
  const location = useLocation()
  const {book} = location.state || {}
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    if (book) {
      //Fetch reviews from backend
      fetch(`api/reviews/${book.id}`)
      .then((response) => response.json())
      .then((data) => {
        setReviews(data)
      })
      .catch((error) => {
        console.error('Error fetching reviews:', error)
      })
    }
  }, [book])

  if (!book) {
    return <Typography>No book data available.</Typography>
  }

  return (
    <Box sx={{marginTop: 4}}>
      <Typography variant="h5">User Reviews</Typography>
      {reviews.length > 0 ? (
        reviews.map((review, index)=> (
          <Box key={index}
          sx={{
            padding: 2,
            border: '2px solid #ddd',
            borderRadius: 2,
            marginBottom: 2
          }}
          >
            <Typography variant="body1">{review.text}</Typography>
            <Typography variant="body2" color="textSecondary">- {review.userName}</Typography>
            </Box>
        ))
        ) : (
            <Typography>No reviews yet.</Typography>
        )}
        </Box>
  )
}
        
      
    
  
