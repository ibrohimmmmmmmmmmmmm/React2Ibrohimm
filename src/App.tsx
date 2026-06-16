// import { useFormik } from 'formik'
// import React, { useState } from 'react'
// import * as Yup from 'yup';

import Home from "./Home";

// const validationSchema = Yup.object({
//        name: Yup.string()
//          .max(15, 'Must be 15 characters or less')
//          .min(3, 'Must be 3 characters or more')
//          .required('Required'),
//        age: Yup.number()
//          .max(5, 'Must be 5 characters or more')
//          .required('Required'),
//      })

export default function App() {
  // const [data, setData] = useState([])
  // const [open,setOpen] = useState(false) ;
  // const {handleSubmit, values:{name,age},handleChange,touched,errors} = useFormik({
  //   initialValues: {
  //     name : "",
  //     age : ""
  //   },
  //   validationSchema: validationSchema,
  //   onSubmit: submitedValue => {
  //     console.log(submitedValue);
  //     setData((prev) =>[...prev,submitedValue])
  //   },
  // })
  return (
    <Home />
    // <div>
    //   <form onSubmit={handleSubmit}>
    //     <input type="text" value={name} name='name' onChange={handleChange} />

    //     {touched.name && errors.name ? (
    //      <div>{errors.name}</div>
    //    ) : null} <br /> <br />

    //     <input type="text" value={age} name='age' onChange={handleChange} />

    //     {touched.age && errors.age ? (
    //      <div>{errors.age}</div>
    //    ) : null}
    //     <button type='submit'>Submit</button>
    //   </form>

    //   {
    //     data.map((e) => (
    //       <div>
    //         <h1>{e.name}</h1>
    //         <h3>{e.age}</h3>
    //         <button onClick={() => setOpen(true)}>edit</button>
    //       </div>
    //     ))
    //   }
    //   <dialog open={open}>
    //     <input type="text" />
    //     <button onClick={() => setOpen(false)}>Close</button>
    //   </dialog>
    // </div>
  )
}
