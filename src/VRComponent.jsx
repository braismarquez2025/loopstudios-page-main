import vrImg from "./assets/images/mobile/image-interactive.jpg";

export const VRComponent = () => {
    return (
        <article className="article">
            <div className="article_image">
                <img src={vrImg} alt="img-vr" className="article_image-img"/>
            </div>

            <div className="article_content">
                <h2 className="article_content-title text-preset-4">The leader in interactive VR</h2>
                <p className="article_content-text text-preset-6">Founded in 2011, Loopstudios has been producing world-class virtual reality projects for some of the best companies around the globe. Our award-winning creations have 
                    transformed businesses through digital experiences that bind to their brand.
                </p>
            </div>
        </article>
    )
}