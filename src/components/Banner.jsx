import logo from "../assets/logo.png";
import "../styles/Banner.css";

function Banner(){
    return (
        <header className="banner">
            <img src={logo} className="banner-logo" alt="Logo Sneakers"/>

            <div className="banner-content">

                <h1>Magasin d'Ilyes</h1>

                <p>Pour vous assistez au quotidien où que vous allez</p>
                <p>bienvenue</p>

            </div>
        </header>
    );
}
export default Banner;