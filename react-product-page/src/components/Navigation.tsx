import logo from '../assets/brand_logo.jpg';


const Navigation = () => {
    return (

    <nav>
        <div>
            <img src={logo} alt="brand logo"></img>
        </div>

        <ul className="menu">
            <li>
                <a href="#">Menu</a></li>
            <li><a href="#">Location</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>

        <button>Login</button>
    </nav>
    )
}


export default Navigation;