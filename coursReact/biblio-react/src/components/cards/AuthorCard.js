import React from "react";
import './AuthorsCard.css';

const AuthorCard = ({ author }) => {
    const getDisplayAge = (age) => {
        return age > 100 ? `${age} ans décédé` : `${age} ans`;
    }
    return (
        <div className="author-card">
            <div className="author-photo">
                <img src={author.photo} alt={`Photo de ${author.firstName} ${author.lastName}`} />
            </div>

            <div className="author-info">
                <h3 className="author-name">{author.firstName} {author.lstName}</h3>

                <div className="author-detail">
                    <p className="author-country">
                        <span className="icon">Terre</span>
                        {author.country}
                    </p>

                    <p className="author-age">
                        <span className="icon">Date</span>
                        {getDisplayAge(author.age)}
                    </p>
                </div>

                <p className="author-biography">{author.biography}</p>
            </div>
        </div>
    )
}
export default AuthorCard;