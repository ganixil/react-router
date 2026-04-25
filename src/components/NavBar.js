import { Link } from 'react-router-dom';
import '../styles/components/NavBar.css';

export default function NavBar(){
    return (
        <nav className='navbar'>
            {/**
             * Link is a component from react-router-dom
             * that allows us to navigate to different routes
             * without refreshing the page,
             * which is essential for a single-page application (SPA).
             *  */}
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/contact'>Contact</Link>
        </nav>
    );
}