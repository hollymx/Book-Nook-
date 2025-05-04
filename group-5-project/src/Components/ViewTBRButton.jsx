import React from 'react'
import { useNavigate } from 'react-router-dom'
import {Button} from '@mui/material'

export default function ViewTBRButton({ book }){
  const navigate = useNavigate()

  const handleClick = () => {

    const isApiFormat = book?.volumeInfo; //Updating the View TBR button to accept books via API and prepared books in the profile page

    const preparedBook = isApiFormat
    ? {

      title: book.volumeInfo.title,
      author: book.volumeInfo.authors?.join(','),
      image: book.volumeInfo.imageLinks?.thumbnail,
    }
    : {
      title: book?.title,
      author: book?.author,
      image: book?.image,

    };

    navigate('/tbr', { state: {book: preparedBook} });
  };

  return (
    <Button variant="contained" color="primary" onClick={handleClick}>
      View TBR
    </Button>
  )
}
