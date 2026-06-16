import { useFormik } from 'formik';
import React, { useState } from 'react'

export default function Home() {

    const [idx,setIdx] = useState(null)
    const [data,setData] = useState([
        {
        id: 1,
        name : "Ibrohim",
        age : 17
        },
        {
        id: 2,
        name : "Ismoil",
        age : 15
        },
    ]);
    const formik = useFormik({
        initialValues :{
            name : "",
            age : ""
        },
        onSubmit : (values) => {
            const newUser= {
            id :Date.now(),
            name : values.name ,
            age : values.age
        }
        setData([...data,newUser])
        }
    });
    const editformik = useFormik ({
        initialValues :{
            name : "",
            age : ""
        },
        onSubmit : (values) => {
             const newUser = data.map ((e) => {
                if(e.id == idx) {
                return {
                    ...e,
                    ...values
                }
            }
            return e
        })
        setData(newUser)
        setIdx (null)
        }
        
    });
    function deleteUser (id) {
        const newData = data.filter((e) => e.id !== id);
        setData(newData)
    }
    // function addUser () {
    //     const newUser= {
    //         id :Date.now(),
    //         name ,
    //         age
    //     }
    //     setData([...data,newUser])
    // }
    
    // function updateUser (id) {
    //     const newUser = data.map ((e) => {
    //         if(e.id == id) {
    //             return {
    //                 ...e,
    //                 id : e.id,
    //                 name : nameEdit,
    //                 age : ageEdit
    //             }
    //         }
    //         return e
    //     })
    //     setData(newUser)
    //     setNameEdit ("") ,
    //     setAgeEdit ("")
    // }
  return (
    <>
        <div>
            <form onSubmit={formik.handleSubmit}>
            <input name='name' value={formik.values.name} type="text" placeholder='Name' onChange={formik.handleChange}/>
            <input name='age' value={formik.values.age} type="text" placeholder='age' onChange={formik.handleChange}/>
            <button type='submit'>add</button>
            </form>
            {data.map((user) => (
                <div key={user.id}>
                    <h1>{user.name}</h1>
                    <h3>{user.age}</h3>
                    <button onClick={() => deleteUser(user.id)}>delete</button>
                    <button onClick={() => {
  setIdx(user.id)

  editformik.setValues({
    name: user.name,
    age: user.age
  })
}}>
  edit
</button>
                    {idx === user.id && (
                        <form onSubmit={editformik.handleSubmit}>
                        <button type='submit'>update</button>
                        <input name='name' value={editformik.values.name} type="text" onChange={editformik.handleChange}/>
                        <input name='age' value={editformik.values.age} type="text" onChange={editformik.handleChange} />
                    </form>
                    )}
                </div>
            ))}
        </div> 
    </>
  )
}
