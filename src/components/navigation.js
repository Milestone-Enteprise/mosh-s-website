import React from 'react';
import {Link, useNavigate} from 'react-router-dom'



function Navbar(){
    const navigate = useNavigate();
    const [loggedIn,setloggedIn] = React.useState(!!localStorage.getItem('token'));

    React.useEffect(()=>{
        const updatelogin = ()=>{
           return setloggedIn(!!localStorage.getItem("token"));
        }
        window.addEventListener("authChanged", updatelogin);
        return ()=>(
            window.removeEventListener("authChanged", updatelogin)
        )
    },[])

    const Login = ()=>{
        navigate("/users");
    }
    const Logout =()=>{
        localStorage.removeItem('token');
        setloggedIn(false);
        navigate('/');
    }
    return(
            <nav>
                <div className="navbar">
                        <img className="logo"
                        src='https://res.cloudinary.com/dpvnxaxv4/image/upload/v1797524327/Screenshot_2026-12-17_182659_c4rnrl.png'
                        alt='mosh wa Errand'/>
                    <p>Mosh wa Errands</p>
                    <Link to='/'> Home </Link>
                    <Link to='/bookErrand'> Bookings </Link>
                    <Link to='/yourErrands'> Errands </Link>
                    <span>
                        { loggedIn ?
                            (
                                <span  onClick={Logout}>
                                    Logout
                                </span>  

                            ):(
                                <span   onClick={Login}>
                                    Login
                                </span>                     
                            )
                        }
                    </span>
                </div>
            </nav>
    )
}

export default Navbar;



