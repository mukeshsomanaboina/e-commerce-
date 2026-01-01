import React from 'react'
import { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import './SignIn.css';


export default function SignIn(){
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true)
    const [loginEmail, setLoginEmail] = useState("")
    const [loginPassword, setLoginPassword] = useState("")
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [gender, setGender] = useState("")
    const [signupEmail, setSignupEmail] = useState("")
    const [signupPassword, setSignupPassword] = useState("")
    const[confirmPassword, setConfirmPassword] = useState("")
    const [error, setError]=useState("")

    const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

    const handleSignup = () => {
        if(!firstName || !lastName || !gender || !signupEmail || !signupPassword || !confirmPassword){
            setError("All fields are required")
            return;
        }

        if(!isValidEmail(signupEmail)){
            setError("Invalid email format")
            return;
        }
        
        if(signupPassword.length<8){
            setError("password must be atleast 8 characters")
            return;
        }

        if(signupPassword !== confirmPassword){
            setError("passwords do not match")
            return;
        }

        setError("");

        const user = {
            firstName,
            lastName,
            gender,
            email:signupEmail,
            password:signupPassword,
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("signup success! please login")

        setIsLogin(true);
    };

    const handleLogin = () => {
        if(!loginEmail || !loginPassword){
            setError("invalid email")
            return;
        }

        if(!isValidEmail(loginEmail)){
            setError('invalid email')
            return;
        }

        const savedUser = JSON.parse(localStorage.getItem('user'));

        if(!savedUser){
            setError("no user found")
            return;
        }

        if(
            loginEmail === savedUser.email &&
            loginPassword === savedUser.password
        ){
            setError("")
            alert("login success")

            navigate("/")
        } else {
         setError('incorrect email or password')   
        }
    };

    return(
        <>
        <div className="login-wrapper">
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                    <button
                    className={isLogin?"active":""}
                    onClick={()=>{
                        setIsLogin(true);setError("")
                    }}>LogIn
                    </button>

                    <button
                    className={!isLogin?"active":""}
                    onClick={()=>{
                        setIsLogin(false);setError("");
                    }}>SignUp                 
                    </button>
                </div>

                {error && <p style={{color:'red', marginBottom:"10px"}}>{error}</p>}

                {isLogin?(
                    <>
                    <h1>LOGIN</h1>
                    <div className="form">
                        <input type='email' placeholder='email' value={loginEmail}
                        onChange={(e)=>setLoginEmail(e.target.value)}/>

                        <input type='password' placeholder='password' value={loginPassword}
                        onChange={(e)=>setLoginPassword(e.target.value)}/>

                        <a href='#'>forgot password</a>

                        <button onClick={handleLogin}>Login</button><br/>

                        <p>Not a member?{" "}
                            <a href='#' onClick={()=>setIsLogin(false)}>SignUp</a>
                        </p>
                    </div>
                    </>
                ):(
                    <>
                    <div className="form">
                        <h2>SignUp</h2>

                        <input type='text' placeholder='First name' value={firstName}
                        onChange={(e)=>setFirstName(e.target.value)}/>

                        <input type='text' placeholder='Last name' value={lastName}
                        onChange={(e)=>setLastName(e.target.value)}/>

                        <div className="gender">
                            <label>
                                <input type='radio' name='gender' value='Male' checked={gender === 'Male'}
                                onChange={(e)=>setGender(e.target.value)}/>Male
                            </label>
                            <label>
                                <input type='radio' name='gender' value='Female' checked={gender === 'Female'}
                                onChange={(e)=> setGender(e.target.value)}/>Female
                            </label>
                            <label>
                                <input type='radio' name='gender' value='others' checked={gender === 'others'}
                                onChange={(e)=>setGender(e.target.value)}/>others
                            </label>
                        </div>

                        <input type='email' placeholder='email' value={signupEmail}
                        onChange={(e)=>setSignupEmail(e.target.value)}/>

                        <input type='password' placeholder='password' value={signupPassword}
                        onChange={(e)=>setSignupPassword(e.target.value)}/>

                        <input type='confirm password' placeholder='confirm password' value={confirmPassword}
                        onChange={(e)=>setConfirmPassword(e.target.value)}/>

                        <button onClick={handleSignup}>SignUp</button>
                    </div>
                    </>
                )
    
                }

            </div>
        </div>

        </div>  
        </>
    )


}