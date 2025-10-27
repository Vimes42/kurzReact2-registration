import { useState } from "react"
import "./Registration.css"

export interface Registration {
    username: string,
    email: string,
    password: string,
    passwordConfirm: string, 
}

export const Registration = () => {
const [user, setUser] = useState<Registration>({
   username: '',
   email: '',
   password: '',
   passwordConfirm: '',
})

const [passwordValidity, setPasswordValidity] = useState<string>("")

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(user);
    
    if (user.password === ""){
        setPasswordValidity("");
        setUser({ username: '', email: '', password: '', passwordConfirm: '' });
    } else if (user.password.length >= 8 && user.password === user.passwordConfirm){
        setPasswordValidity("");
        setUser({ username: '', email: '', password: '', passwordConfirm: '' });
    } else if (user.password.length < 8 && user.password === user.passwordConfirm){
        setPasswordValidity("Heslo musí mít minimálně 8 znaků.");
    } else if (user.password.length >= 8 && user.password !== user.passwordConfirm){
        setPasswordValidity("Hesla se neshodují.");
    } else {
        setPasswordValidity("Heslo musí mít mininálně 8 znaků, hesla se neshodují.");
    }
}

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({
        ...user, [e.target.name]: e.target.value
    })
}


return (
    <form onSubmit={handleSubmit}>
        <input type='text' id='username' name='username' value={user.username === "" ? user.email.split("@")[0] : user.username} required placeholder='username' onChange={handleChange} />
        <input type='email' id='email' name='email' value={user.email} required placeholder='e-mail' onChange={handleChange} />
        <input type='password'id='password' name='password' value={user.password} required placeholder='password' onChange={handleChange} />
        <input type='password'id='passwordConfirm' name='passwordConfirm' value={user.passwordConfirm} required placeholder='confirm password' onChange={handleChange} />
        <div className="passwordCheck">
            {passwordValidity}
        </div>
        <button type="submit" className="submitBtn">REGISTER</button>
    </form>
)


}