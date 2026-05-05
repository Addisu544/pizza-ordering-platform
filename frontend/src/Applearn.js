import React ,{useState}from 'react';
const App=()=>{

const [form,setForm]=useState({name:'', email:''})


const handleChange=(e)=>{
    const{name,value}=e.target;
    setForm({...form,[name]:value});
}
const handleSubmit=(e)=>{
    e.preventDefault();
    alert( `registering ${form.name}`);
}






return(
<form onSubmit={handleSubmit}>
<h1>react form</h1>
<div>
<label htmlFor='name'>name</label>
<input
type='text'
name='name'
id='name'
value={form.name}
onChange={handleChange}
required
/>
</div>

<div>
<label htmlFor='email'>email</label>
<input
type='email'
name='email'
id='email'
value={form.email}
onChange={handleChange}
required
/>
</div>


<input
type='file'
name='file'
id='file'
// value={form.email}
// onChange={handleChange}
required
/>
<div>
    <button type='submit'>sub</button>
</div>



</form>


    );

}

export default App;