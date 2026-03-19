import React, { useEffect, useState } from 'react'
import './index.css'

const FormComp = ({setCloseForm, closeForm, formTitle, formObj, validateForm}) => {



  return (
    <div className='absolute w-full h-full flex justify-center items-center'>
      <div className='relative h-[100vh] w-full backdrop-blur-lg bg-[#0e010128] flex flex-col justify-center items-center gap-10'>
        <div className='relative min-w-1/2 min-h-1/2 bg-[#ffffff] shadow-lg rounded-lg flex flex-col items-center justify-center'>
        <button className='absolute top-10 right-10 bg-red-500 h-7 w-7 rounded-full text-white font-bold text-[20px] justify-center items-center hover:scale-90 transition-all duration-300'
        onClick={()=>setCloseForm(!closeForm)}
        >
          X
        </button>
          <h1 className='text-[30px] font-bold text-center mt-10'>{formTitle}</h1>

          {
            formObj?.map((form, index) => {
              return (
                <input key={index} type={form?.type} placeholder={form?.placeholder} className='w-[80%] h-10 border-2 border-gray-300 rounded-lg px-3 mt-5 focus:outline-none focus:ring-2 focus:ring-blue-500'
                onChange={form?.setStateName}
                value={form?.stateName}
                />
              )
            })
          }

          <button className='px-10 py-1 bg-[#0ff] text-[20px] rounded-2xl font-bold hover:scale-90 cursor-pointer transition-all duration-300 mt-5'
          onClick={()=>{
            const validateFormVal = validateForm();
            if(validateFormVal){
              setCloseForm(!closeForm)
              alert("form submitted successfully")
              formObj?.forEach((form)=>{
                console.log(form?.stateName)
                form?.setStateName({target:{value:''}})
              })
            }
            else{
              alert("Please fill all the fields correctly")
            }
          }}>
            Submit
          </button>

        </div>
      </div>
    </div>
  )
}

function App() {

  const [time, setTime] = useState(new Date())
  const [closeForm, setCloseForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearTimeout(timer)
  })

  const formObj = [
    {
      type: 'text',
      placeholder: 'Enter your name',
      stateName: name,
      setStateName: (e) => setName(e.target.value)
    },
    {
      type: 'email',
      placeholder: 'Enter your email',
      stateName: email,
      setStateName: (e) => setEmail(e.target.value)
    },
    {
      type: 'password',
      placeholder: 'Enter your password',
      stateName: password,
      setStateName: (e) => setPassword(e.target.value)
    }
  ] 

  const validateForm= ()=>{
    if(name === '' || email === '' || password === ''){
      return false;
    }

    if(password.length < 6){
      return false;
    }

    if( !email.includes('@') || !email.includes('.')){
      return false;
    }

    if(name.length < 3){
      return false;
    }
    return true;
  }




  return (
    <div className='w-full h-[100vh] flex flex-col gap-10 justify-center items-center'>
      <div className='relative w-[400px] h-[400px] border-2 border-black rounded-full'>
        {/* get seconds */}
        <div className='absolute w-[5px] bg-black h-[150px] top-1/2 left-1/2 origin-top'
          style={{
            transform: `translateX(-50%) rotate(${time.getSeconds() * 6}deg)`
          }}
        ></div>

        {/* miniumts hand  */}
        <div className='w-[5px] h-[130px] bg-black absolute origin-top top-1/2 left-1/2'
          style={{
            transform: `translateX(-50%) rotate(${time.getMinutes() * 6}deg)`
          }}
        >
        </div>

        {/* hour hand  */}
        <div className='absolute w-[5px] h-[100px] bg-black top-1/2 left-1/2 origin-top'
          style={{
            transform: `translateX(-50%) rotate(${time.getHours() * 6}deg)`
          }}
        >
        </div>
      </div>

      <button className='px-10 py-1 bg-[#0ff] text-[20px] rounded-2xl font-bold hover:scale-90 cursor-pointer transition-all duration-300'
        onClick={() => {
          setCloseForm(true)
        }}
      >
        Sign Up
      </button>
      {closeForm && <FormComp setCloseForm={setCloseForm} closeForm={closeForm} formTitle="Sign Up" formObj={formObj} validateForm={validateForm} />}
    </div>
  )
}

export default App