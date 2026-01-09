import flipkartIcon from '../assets/flipkart.png';
import amazonIcon from '../assets/amazon.png';
import shoeImage from '../assets/shoe_image.jpg';
import '../App.css';

const HeroSection = () => {
    return (
        <main className="hero-section">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>


                <div className='hero-btn'>
                    <button>Shop Now</button>
                    <button className='secondary-btn'>Category</button>
                </div>


                <div className="shopping">
                    <p>Also Available On </p>

                    <div className='brand-icons'>
                        <img src={flipkartIcon} alt="flipkart-logo"></img>
                        <img src={amazonIcon} alt="amazon-logo"></img>
                    </div>
                </div>
            </div>


            <div className="hero-image">
                <img src={shoeImage} alt="hero-image"></img>
            </div>
        </main>
    )
}

export default HeroSection;