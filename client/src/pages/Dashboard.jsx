import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard(){

const [forms,setForms] = useState([]);
const navigate = useNavigate();

/* FETCH ALL FORMS */

const fetchForms = async () => {

try{

const res = await axios.get("http://localhost:5000/api/forms");
setForms(res.data);

}catch(error){

console.error("Error fetching forms:",error);

}

};

/* LOAD FORMS ON PAGE LOAD */

useEffect(()=>{

fetchForms();

},[]);


/* DELETE FORM */

const deleteForm = async (id) => {

if(!window.confirm("Delete this form?")) return;

try{

await axios.delete(`http://localhost:5000/api/forms/${id}`);

fetchForms();

}catch(error){

console.error("Error deleting form:",error);

}

};


return(

<div className="container">

<h2>Your Forms</h2>

{forms.length === 0 && (
<p className="no-forms">No forms created yet</p>
)}

<div className="forms-grid">

{forms.map(form => (

<div className="form-card" key={form._id}>

<h3>{form.title}</h3>

<div className="form-actions">

<button
className="open-btn"
onClick={()=>navigate(`/form/${form._id}`)}
>
Open
</button>

<button
className="response-btn"
onClick={()=>navigate(`/responses/${form._id}`)}
>
Responses
</button>

<button
className="delete-btn"
onClick={()=>deleteForm(form._id)}
>
Delete
</button>

</div>

</div>

))}

</div>

</div>

);

}

export default Dashboard;