import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const[formData,setFormData] = useState({
    firstName:"", lastName:"" , email:"",country:"",comments:false,Candidates:false, offers:false,pushNotification:""
  })

  function changeHandler(event){
    const {name,value,checked,type} = event.target ; 

    setFormData(prevData=>
      {
     return{ ...prevData,
      [name] : type==="checkbox" ? checked: value}
    })
    
  }

  function submitHandler(event){
    event.preventDefault() ;
    console.log(formData);
  }

  // useEffect(()=>{
  //   console.log(formData);
  // },[formData])

  return (
    <div className="App">
      
    <form onSubmit={submitHandler}>
       <label htmlFor='firstName'>First Name</label><br/>
       <input 
       id='firstName' 
       name='firstName' 
       value={formData.firstName} 
       type='text'
       placeholder='Enter Your First Name' 
       onChange={changeHandler}
       /><br/>
      
       <label htmlFor='lastName'>Last Name</label><br/>
       <input id='lastName' name='lastName' value={formData.lastName} type='text' placeholder='Enter Your Last Name' onChange={changeHandler}/>
       <br/>
       <label htmlFor='email'>Email</label><br/>
       <input id='email' name='email' value={formData.email} type='email' placeholder='Enter Your Email' onChange={changeHandler}/>

      <select name='country' value={formData.country} id='country' onChange={changeHandler}>
        <option value="India"> India</option>
        <option value="Japan"> Japan</option>
        <option value="Nepal"> Nepal</option>
        <option value="Bhutan"> Bhutan</option>
      </select>
      <label htmlFor='country'> Country </label>

    
   <fieldset>
    <legend> By Email</legend>
  

    <input
    type='checkbox' 
    id='comments' 
    name="comments"
    checked={formData.comments} 
    onChange={changeHandler} />

    <label htmlFor='comments'> Comments</label>

    <input
    type='checkbox' id='Candidates' name="Candidates" checked={formData.Candidates}  onChange={changeHandler} />
    <label htmlFor='Candidates'> Candidates</label>

    <input
    type='checkbox' id='offers' name="offers" checked={formData.offers}  onChange={changeHandler} />
    <label htmlFor='offers'> offers</label>
    </fieldset>


    <fieldset> 
      <legend> Push Notifications</legend>


      <input 
      type='radio'
      onChange={changeHandler}
      name='pushNotification'
      id='everything'
      value="everything"
      />
      <label htmlFor='everything'>Everything</label>
      <br/> 

      <input 
      type='radio'
      onChange={changeHandler}
      name='pushNotification'
      id='pushEmail'
      value="Same as Email"
      />
      <label htmlFor='pushEmail'>Same as Email</label>
      <br/>


      <input 
      type='radio'
      onChange={changeHandler}
      name='pushNotification'
      id='pushNothing'
      value="No Push Notifications"
      />
      <label htmlFor='pushNothing'>No Push Notifications</label>



    </fieldset>
     
    <button>
    Save
    </button>
     


      </form>     
    </div>
  );
}

export default App;
