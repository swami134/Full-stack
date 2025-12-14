import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [input, setInput] = useState('')

  useEffect(() => {
    const load = async () => {
      const res = await axios.get('http://localhost:5000/tasks')
      console.log(res)
      setData(res.data)
      setIsLoading(false)
    }
    load()
  }, [])

  const handleInput = async () => {
    const res = await axios.post('http://localhost:5000/add', {
      task: input
    })
    setData([...data, res.data])
    setInput('')
  }

  const handleDelete = async (id) => {
    const res = await axios.delete(`http://localhost:5000/delete/${id}`, {
      message: 'delete'
    })
    setData(data.filter(i => i.name !== id))

  }

  const handleEdit = (id) => {
    alert('Edit', id)
    console.log('Edit', id)

  }

  return (
    <div className='flex flex-col gap-5 p-5'>
      <input className='border border-gray-300 p-2 rounded  ' type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder='Enter Your Training Task' />
      <button onClick={handleInput} className='border border-gray-300 p-2 rounded bg-blue-500 text-white hover:bg-blue-600'>Add</button>
      <ul className='flex flex-col gap-3'>
        {
          isLoading ? <div className='flex justify-center items-center'>
            <p className='font-bold text-xl'>Loading...</p>
          </div> :
            data.map((i) => {
              return <div key={i.name} className='border border-gray-300 p-3 rounded flex justify-between items-center'>
                <div className='flex flex-col gap-2'>
                  <div className=''>{i.name}</div>
                  <div >{i.task_name}</div>
                  <button className='bg-red-500 p-3 rounded text-white hover:bg-red-600' onClick={() => handleDelete(i.name)} >Delete</button>
                  <button className='bg-green-500 p-3 rounded text-white hover:bg-green-600' onClick={() => handleEdit(i.name)} >Edit</button>
                </div>
              </div>
            })
        }
      </ul>
    </div>
  )
}

export default App