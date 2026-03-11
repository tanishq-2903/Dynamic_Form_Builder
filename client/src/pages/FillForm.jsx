import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import FormField from "../components/FormField";

function FillForm(){

const { id } = useParams();
const navigate = useNavigate();

const [form,setForm] = useState(null);
const [answers,setAnswers] = useState({});
const [submitted,setSubmitted] = useState(false);


/* FETCH FORM */

useEffect(()=>{

axios.get(`http://localhost:5000/api/forms/${id}`)
.then(res => setForm(res.data))
.catch(err => console.log("Error loading form:",err));

},[id]);


/* HANDLE INPUT CHANGE */

const handleChange = (label,value)=>{

setAnswers({
...answers,
[label]:value
});

};


/* SUBMIT FORM */

const submitForm = async ()=>{

try{

await axios.post("http://localhost:5000/api/responses/submit",{
formId:id,
answers
});

setSubmitted(true);

}catch(error){

console.log("Submission error:",error);

}

};


/* SUCCESS MESSAGE PAGE */

if(submitted){

return(

<div className="form-container">

<h2>✅ Your response has been recorded</h2>

<p>Thank you for submitting the form.</p>

<button
className="submit-btn"
onClick={()=>navigate("/")}
>
Back to Home
</button>

</div>

);

}


/* LOADING STATE */

if(!form){

return(

<div className="form-container">
<p>Loading form...</p>
</div>

);

}


/* FORM UI */

return(

<div className="form-container">

<h2>{form.title}</h2>

{form.fields.map((field,index)=>(

<FormField
key={index}
field={field}
onChange={handleChange}
/>

))}

<button
className="submit-btn"
onClick={submitForm}
>
Submit
</button>

</div>

)

}

export default FillForm;