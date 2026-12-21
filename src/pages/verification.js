import React from 'react';
import styles from '../styles/verification.module.css'
import { getUsers, removeItem } from '../data/userverification';


const   otpsenderButton = async()=>{
           
    try{

//======================================  otp  send to the server ============================================================

        const id = document.getElementById(1).value;
        const id2 = document.getElementById(2).value;
        const id3 = document.getElementById(3).value;
        const id4 = document.getElementById(4).value;
        const id5 =document.getElementById(5).value;
        const id6 = document.getElementById(6).value;
        
        const otpentered = String(id+id2+id3+id4+id5+id6)
        console.log(otpentered)
        
// ====================================================== user information =====================================================

        let name = '';
        let email = '';
        let phone = '';
        let username = '';
        let password = '';

        const user = getUsers();

        if (user.length > 0) {
            ({
                name,
                email,
                phone,
                username,
                password
            } = user[0]);
        }

        console.log(name, email, phone, username, password);

//================================= fectch  request ==================================


        const response = await fetch('https://mosh-wa-errands-backend.mmikeelvis001.workers.dev/api/verification',{
                method: 'POST',
                headers:{'Content-Type':"application/json"},
                body: JSON.stringify({otpentered,name,email,phone,username,password})
            })

        const feedback = await response.json();
        if(!response.ok){
            throw new Error(Error);
        }
        alert(feedback.message);
        removeItem();
         
        
    }catch(error){
        throw Error(error)
    }
}




function Verify(){
    return(
    <section className={styles.container} >
        <h2>Verify Your Email</h2>
        <p>Enter the 6-digit code sent to your email</p>
        <div className={styles.otp} onChange={input} onKeyDown={backspace}>
        <input id={1} type="text" maxLength="1" required />
        <input id={2} type="text" maxLength="1" required />
        <input id={3} type="text" maxLength="1" required />
        <input id={4} type="text" maxLength="1" required />
        <input id={5} type="text" maxLength="1" required/>
        <input id={6} type="text" maxLength="1" required />
        </div>
        <span>Resend otp</span>
        <button className="verification-btn" onClick={otpsenderButton} id='button'>Verify OTP</button>
        <p id="message"></p>
    </section>

    )
}




function input(){
    const addInput = document.querySelectorAll('input');
    addInput.forEach((input,index)=>{
     if (input.value && index < addInput.length -1){
            addInput[index+1].focus()
        }
    })
    
}

function backspace(event){

    const addInput = document.querySelectorAll('input');
       const currentInput = event.target;

    const index = Array.from(addInput).indexOf(currentInput);
        
              if (event.key === "Backspace" && index > 0 && currentInput.value ===""){
            addInput[index-1].focus()
        }
    
}


export default Verify;
