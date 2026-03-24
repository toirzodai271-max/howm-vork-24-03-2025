import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'

let api = "https://69416905686bc3ca8166e094.mockapi.io/users"

const App = () => {
  const [data, setData] = useState([])
  const [editUser, setEditUser] = useState(null)
  const [open, setOpen] = useState(false)

  const handleClickOpen = () => {
    setOpen(true)
    setEditUser(null)
    reset({})
  }

  const handleClose = () => {
    setOpen(false)
    setEditUser(null)
    reset({})
  }

  const {
    register,
    handleSubmit,
    reset
  } = useForm()

  // GET
  async function getData() {
    try {
      let { data } = await axios.get(api)
      setData(data)
    } catch (error) {
      console.error(error)
    }
  }

  // DELETE
  async function deleteUser(id) {
    try {
      await axios.delete(`${api}/${id}`)
      getData()
    } catch (error) {
      console.error(error)
    }
  }

  // ADD
  const addUser = async (value) => {
    try {
      await axios.post(api, value)
      getData()
      handleClose()
    } catch (error) {
      console.error(error)
    }
  }

  
  const updateUser = async (value) => {
    try {
      await axios.put(`${api}/${editUser.id}`, value)
      getData()
      handleClose()
    } catch (error) {
      console.error(error)
    }
  }

  
  const Submit = (value) => {
    if (editUser) {
      updateUser(value)
    } else {
      addUser(value)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div>

      <Button variant="outlined" onClick={handleClickOpen}>
        Open add user
      </Button>

      <br /><br />

      <table className='w-[80%] text-center border border-gray-400 m-auto'>
        <thead className="bg-gray-200">
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>AGE</th>
            <th>JOB</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody className='bg-gray-100'>
          {data.map((e) => (
            <tr key={e.id} className='hover:bg-gray-200'>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.age}</td>
              <td>{e.job}</td>
              <td>
                <Button onClick={() => deleteUser(e.id)}>
                  delete
                </Button>

                <Button
                  onClick={() => {
                    setEditUser(e)
                    reset(e)
                    setOpen(true)
                  }}
                >
                  edit
                </Button>

                <Button
                  onClick={() =>
                    alert(`Name: ${e.name}\nAge: ${e.age}\nJob: ${e.job}`)
                  }
                >
                  info
                </Button>
                <input type="checkbox" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          {editUser ? "Edit User" : "Add User"}
        </DialogTitle>

        <DialogContent>
          <form onSubmit={handleSubmit(Submit)}>

            <input
              type="text"
              placeholder="name"
              {...register("name", { required: true })}
            />

            <input
              type="number"
              placeholder="age"
              {...register("age", { required: true })}
            />

            <input
              type="text"
              placeholder="job"
              {...register("job")}
            />

            <br /><br />

            <button type="submit">
              {editUser ? "Update" : "Save"}
            </button>

          </form>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
        </DialogActions>
      </Dialog>

    </div>
  )
}

export default App
