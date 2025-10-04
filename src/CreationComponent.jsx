export const CreationComponent = ({ creationImg, name, className = "" }) => {
    return (
            <article className="creations_article ">
                <img src={creationImg} alt="creations-img" className="creations_article-img"/>
                <h3 className={`creations_article-name text-preset-5 ${className}`}>{name}</h3>
            </article>
    )
}