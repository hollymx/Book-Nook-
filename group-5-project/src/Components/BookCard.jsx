import './BookCard.css'
import BooksLibrary from '../Utils/DisplayBooksForHomepage';


import {Link} from 'react-router-dom';

function BookCard ({id, title, author, image}) { // Defines bookcard component and accepts props
    return (
        <Link to={`/trending/${id}`} className="book-card-link"> 
            <div className="book-card">
                <img src={image} alt={`Cover of ${title}`} className="book-cover" />
                <div className="book-info">
                    <h3 className="book-title">{title}</h3>
                    <p className="book-author">{author}</p>
                </div>
            </div>
        </Link>
    );
}

export default BookCard;


/*  <Link to={`/trending/${id}`} className="book-card-link">  => Wraps bookcard in clickable link. When clicked, navigates reader to /book/001 based on ID number.
<div className="book-card"> => Wraps visual card

<div className="book-info"> => Container for the text info: title and author

<h3 className="book-title">{title}</h3>
                    <p className="book-author">{author}</p>     => Shows the title and author using props */

