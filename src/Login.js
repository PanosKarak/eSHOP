import React, {useState} from 'react'; 
import './Login.css';
import StorefrontIcon from '@mui/icons-material/Storefront';
import {Link, useNavigate} from 'react-router-dom';
import {auth} from './Firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";


function Login() {

    const navigate = useNavigate();
    const[email, setEmail] = React.useState('');
    const[password, setPassword] = React.useState('');


    const singIn = e => {
        e.preventDefault();

        signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            navigate('/');
            //logged in, redirect to homepage
        })
        .catch(error => alert(error.message))
    }



        const register = e => {
        e.preventDefault();

        createUserWithEmailAndPassword(auth, email, password)
        .then(() => {
            navigate('/'); // redirect to homepage
        })
        .catch(error => alert(error.message))
    }

    return (
        <div className="login">
            <Link to='/' style={{ textDecoration: 'none' }}>
                <div className="login_logo">
                    <StorefrontIcon fontSize='large' className='login__logoImage'/>
                    <h2 className="login__logoTitle">eShop</h2>
                </div>
            </Link>

            <div className="login__container">
                <h1>Sign in</h1>
                <form>
                    <input type="text" placeholder="Email or phone number" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" onClick={singIn}>Sign in</button>
                    <p>Forgot your password? <a href="">Press here</a></p>
                    <hr />
                    <p>Dont have an account? Write your email and password above and press <a href="" onClick={register}>Sign Up</a></p>
                </form>
            </div>
        </div>
    )
}

export default Login;