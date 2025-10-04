import { CreationComponent } from "./CreationComponent";
import earth from "./assets/images/mobile/image-deep-earth.jpg";
import arcade from "./assets/images/mobile/image-night-arcade.jpg";
import soccer from "./assets/images/mobile/image-soccer-team.jpg";
import grid from "./assets/images/mobile/image-grid.jpg";
import above from "./assets/images/mobile/image-from-above.jpg";
import borealis from "./assets/images/mobile/image-pocket-borealis.jpg";
import curiosity from "./assets/images/mobile/image-curiosity.jpg";
import fisheye from "./assets/images/mobile/image-fisheye.jpg";

import earthDesktop from "./assets/images/desktop/image-deep-earth.jpg";
import arcadeDesktop from "./assets/images/desktop/image-night-arcade.jpg";
import soccerDesktop from "./assets/images/desktop/image-soccer-team.jpg";
import gridDesktop from "./assets/images/desktop/image-grid.jpg";
import aboveDesktop from "./assets/images/desktop/image-from-above.jpg";
import borealisDesktop from "./assets/images/desktop/image-pocket-borealis.jpg";
import curiosityDesktop from "./assets/images/desktop/image-curiosity.jpg";
import fisheyeDesktop from "./assets/images/desktop/image-fisheye.jpg";



export const Creations = () => {
    return (
        <section className="creations">
            <div className="creations_desktop">
                <h2 className="creations_title text-preset-4">OUR CREATIONS</h2>
                <div className="creations_button button-desktop text-preset-7">SEE ALL</div>
            </div>

            <div className="creations_container">
                <CreationComponent creationImg={earth} name="DEEP EARTH"/>
                <CreationComponent creationImg={arcade} name="NIGHT ARCADE"/>
                <CreationComponent creationImg={soccer} name="SOCCER TEAM VR"/>
                <CreationComponent creationImg={grid} name="THE GRID" className="style-width"/>
                <CreationComponent creationImg={above} name="FROM UP ABOVE VR"/>
                <CreationComponent creationImg={borealis} name="POCKET BOREALIS"/>
                <CreationComponent creationImg={curiosity} name="THE CURIOSITY"/>
                <CreationComponent creationImg={fisheye} name="MAKE IT FISHEYE"/>
            </div>

            <div className="creations_containerDesktop">
                <CreationComponent creationImg={earthDesktop} name="DEEP EARTH"/>
                <CreationComponent creationImg={arcadeDesktop} name="NIGHT ARCADE"/>
                <CreationComponent creationImg={soccerDesktop} name="SOCCER TEAM VR"/>
                <CreationComponent creationImg={gridDesktop} name="THE GRID" className="style-width"/>
                <CreationComponent creationImg={aboveDesktop} name="FROM UP ABOVE VR"/>
                <CreationComponent creationImg={borealisDesktop} name="POCKET BOREALIS"/>
                <CreationComponent creationImg={curiosityDesktop} name="THE CURIOSITY"/>
                <CreationComponent creationImg={fisheyeDesktop} name="MAKE IT FISHEYE"/>
            </div>

            <div className="creations_button text-preset-7">SEE ALL</div>
        </section>
    )
}