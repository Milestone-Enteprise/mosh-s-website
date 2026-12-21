import * as React from 'react';
import styles from'../styles/login.module.css'
//import style from '../styles/bookerrands.module.css'
import { useNavigate } from 'react-router-dom';



//custom hook for saving to localstorage>>>>>>>>>>>>>>>>>


function User(){
const navigate = useNavigate();
const [isLoading,setIsLoading] = React.useState(false);
const [showpassword, setShowpassword]= React.useState(false);
const [login,setLogin] = React.useState({   
    email:'',
});

React.useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const token = params.get('token');
    if (!token) {
        return;
    }
   setIsLoading(true);
    localStorage.setItem('token', token);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    window.dispatchEvent(new Event("authChanged"));
    navigate('/BookErrand', { replace: true });
}, [navigate]);



//HANDLES LOGIN INPUT
const loginHandler = ((event)=>{
    const{name,value} = event.target
    
    setLogin((data=>({
        ...data,
        [name]: value,
    })))
})


//login with google

const googleLogin= async()=>{

window.location.href = "https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/google";
}




//handles login submittion form
 const loginForm = (async (event)=>{
    const email = login.email
    event.preventDefault();
    try{

    const response = await fetch('https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/login',{
        method:'POST',
        headers:{'Content-Type':"application/json"},
        body: JSON.stringify({email})
    })
    if(!response.ok){
        throw new Error(" there was an error in your request.Please confirm and try again")
    }
    const data =  await response.json();
    alert(data.message)
    localStorage.setItem('token', data.token);
    window.dispatchEvent(new Event("authChanged"));
    navigate('/BookErrand')
    setLogin({
        email:''})    

    }
catch(error){
    alert('invalid username or password')
}
})


if(isLoading){
    return(
        <section className ={styles.Loading}>
            <p>please be patient as the site is Loading</p>
        </section>
   )
}
return( 
<section  className={styles.LoginLayout}> 

        <div className={styles.container}>
            <h2 id="form-title">Mosh wa errands</h2>
                <h1>Welcome Back</h1>

                <p className={styles.logindescription}>
                    Sign in to book and manage your errands
                </p>

                <button
                    className={styles.googleloginbtn}
                    onClick={googleLogin}
                >
                    <svg viewBox="0 0 48 48" width="23" height="23">
                        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.5 13.2l7.9 6.1C12.3 13.7 17.7 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.6 2.9-2.3 5.3-4.8 7l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.4z"/>
                        <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.9-6.1C.9 16.3 0 20 0 24s.9 7.7 2.5 10.8l7.9-6.1z"/>
                        <path fill="#34A853" d="M24 48c6.3 0 11.6-2.1 15.5-6.1l-7.6-5.9c-2.1 1.4-4.7 2.2-7.9 2.2-6.3 0-11.7-4.2-13.6-9.9l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
                    </svg>

                    <span>Continue with Google</span>
                </button>

                <div className={styles.logindivider}>
                    <span></span>
                    <p>or</p>
                    <span></span>
                </div>
            <form className={styles.loginform} onSubmit={loginForm}>
                <div className={styles.formgroup}>
                    <label htmlFor="login">Email</label>
                    <input 
                    type="text" 
                    className={styles.loginusername}
                    name= 'email'
                    value={login.email}
                    onChange={loginHandler}
                    required/>
                </div>
                <div className={styles.formgroup} >
                    <label htmlFor="login-password">Password</label>
                    <div className={styles.passwordContainer}>
                        <input 
                         type={showpassword ? "text":"password"}
                         className={styles.password}
                        required/>
                        <button  type="button" className={styles.button} onClick={()=>setShowpassword(!showpassword)}>
                            {showpassword ? <img className={styles.seePassword} src="https://res.cloudinary.com/dpvnxaxv4/image/upload/v1796556125/Glossy_Blue_Unlocked_Padlock_Icon_qspcyl.png" alt="show"/>: <img className={styles.seePassword} src="https://res.cloudinary.com/dpvnxaxv4/image/upload/v1796555990/Glossy_Blue_Padlock_Icon_iyh40x.png" alt="hide"/>}
                        </button>
                    </div>
                </div>
                <button  type="submit" className={styles.loginbtn} >
                Login
                </button>
            </form>
        </div>
    </section>
)
}


export default User;


/*
//HANDLES SIGNUP INPUT
const inputHandler = ((event)=>{
    const{name,value} = event.target
    
    setSignUp ((data=>({
        ...data,
        [name]: value,
    })))
})

//handles signup  submittion form
const signUpForm = async (event) => {
    event.preventDefault();

 const name = signUp.name;
 const email= signUp.Email;
 const phone = signUp.Phonenumber;
 const username= signUp.username;
 const password = signUp.password;

 const user = [];
 user.push({name,email,phone,username,password});
 saveUsers(user)

     try {      
        const response = await fetch('https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/register',{
                method: 'POST',
                headers:{'Content-Type':"application/json"},
                body: JSON.stringify({name,email,phone,username,password})
            })

        const feedback = await response.json();
        if(!response.ok){
            throw new Error(Error);
        }
        alert(feedback.message);

        setSignUp({
            name: '',
            username: '',
            password: '',
            Email: '',
            Phonenumber: ''
        });


    navigate('/verification');        
    } catch (error) {
        alert('The username or Email is already registered,try a new email or username')
        throw Error(error.message || 'There was no response from the server');
        
    }

};

<section  className={styles.LoginLayout}> 
        <aside className={style.intro}>
            <span className={style.eyebrow}>
               We relax Mosh ako kwa Ground👌
            </span>

            <h1>
                SIGNUP TODAY,
                <span> YOUR ERRANDS,OUR PRIORITY.</span>
            </h1>

            <p>
                Get more done without the hassle.
                We tulia Mosh ako kwa Ground
            </p>

            <div className={style.benefits}>
                <div>✓ Reliable errand assistance</div>
                <div>✓ Convenient booking process</div>
                <div>✓ Dedicated customer support</div>
            </div>
            <div className={style.support}>
                <span>YOUR ERRANDS OUR PRIORITY🏃</span>
                <h3>We're here to help.</h3>
                <p>We tulia Mosh ako kwa Ground👌.</p>
            </div>
        </aside>  
    <div className={styles.containers}>
        <h2 >Sign Up</h2>
        <form className={styles.signupform} onSubmit={signUpForm}>
            <div className={styles.formgroup}>
                <label htmlFor="signup-Name">Name</label>
                <input 
                type="text" 
                className="signup-name"
                name = 'name'
                minLength={5}
                value= {signUp.name}
                onChange={inputHandler}
                 required/>
            </div>
            <div className={styles.formgroup}>
                <label htmlFor="signup-email">Email</label>
                <input 
                type="email" 
                className="signup-email"
                name = 'Email'
                value= {signUp.Email}
                onChange={inputHandler}
                 required/>
            </div>
            <div className={styles.formgroup}>
                <label htmlFor="signup-phone-number">Phone Number</label>
                <input 
                type="tel"  
                name = 'Phonenumber'
                minLength={10}
                value= {signUp.Phonenumber}
                onChange={inputHandler}              
                required/>
            </div>
            <div className={styles.formgroup}> 
                <label htmlFor="signup-username">Username</label>
                <input 
                type="text"  
                name = 'username'
                value= {signUp.username}
                onChange={inputHandler}                
                required/>
            </div>
            <div className={styles.formgroup}>
                <label htmlFor="signup-password">Password</label>
                <input 
                type="password"
                name = 'password'
                value= {signUp.password}
                onChange={inputHandler}
                 required/>
            </div>
            <button
             type="submit"
             className={styles.signupbtn}
            >Sign Up</button>
        </form>
        <span className={styles.togglelink} onClick={()=>{
            setUser(false)}
            }>Already have an account? login</span>
    </div>
</section>*/