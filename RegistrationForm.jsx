import{Button , TextField} from "@mui/material";
import { useState } from 'react' ;

function RegistrationForm(){
    //FullName,Email,PhoneNumbeer
    //Address,submit,Reset Button
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [mail, setMail] = useState('');
    function handleSubmit() {
        if(!fullName){
            alert('Please fill all mandatory fields');
            return;
        }
        alert(`Thanks for registering.Your Details:
             ${fullname}
             ${phone}
             ${mail}
             `);
        setFullName("");
        setPhone("");
        setMail("");
    }
    return (
        <div>
            <form>
                <TextField
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                fullWidth
                margin="normal"
                required
                />
                <TextField
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                fullWidth
                margin="normal"
                required
                />
                <TextField
                label="Mail"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
                fullWidth
                margin="normal"
                required
                />
                <Button type="submit" variant="contained" color="primary">Submit</Button>   
            </form>
        </div>
    );
}
export default RegistrationForm