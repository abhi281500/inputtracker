import React from 'react'
import { useState } from 'react'



function App() {
  const [name, setname] = useState("Abhi")
  const [email, setemail] = useState('abhi@gmail.com')
  const [number , setnumber] = useState('629019')
  const [password, setpassword] =useState("7621")

  return (
    <>
      <h1>Input Form Tracker</h1>
      <div>
        <form action=" ">
          <div>
                <label htmlFor="name" >name</label>
                <input
                 type="text"
                 value={name}
                 onChange={(e) => setname(e.target.value)}
                 />
          </div>
          
          <div>
                  <label htmlFor="email">email</label>
                  <input type="email" 
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
                  />
          </div>

          <div>
                  <label htmlFor="number" >number</label>
                  <input type="number" 
                  value={number}
                  onChange={(e) =>setnumber(e.target.value)}
                  />
          </div>
          
          <div>
                <label htmlFor=" password" aria-placeholder=''>password</label>
                <input type="password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                />
          </div>

          <button type="submit">submit</button>
          
          
        </form>
      </div>
      <div>
        <p> Name : {name}</p>
        <p> Email : {email}</p>
        <p> Number : {number}</p>
        <p> Password : {password}</p>

      </div>
    </>
  )
}

export default App
