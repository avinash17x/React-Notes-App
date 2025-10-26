  import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e)=> {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({title,detail}  )
    setTask(copyTask)
    console.log('Form submitted');
    setTitle('')
    setDetail('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div id='main' className='bg-black min-h-screen text-white flex flex-wrap justify-center relative'>
      <div id='div1' className='h-[300px] mt-15'>
        <form onSubmit={(e)=> {
        submitHandler(e)
      }}> 
      <h1 className='text-4xl p-4 border-2 rounded-2xl mb-5 text-center'>Notes</h1>

        <div className='flex flex-col gap-5'>

          <input className='px-5 py-2 font-medium border-2 rounded-2xl bg-gray-800 outline-none' 
          type="text" placeholder='Enter Notes Heading' value={title} onChange={(e)=>{
            setTitle(e.target.value)
          }}/>

          <textarea className='px-5 py-2 h-30 font-medium border-2 rounded-2xl bg-gray-800 mb-7 outline-none' type="text" placeholder='Enter Details' value={detail} onChange={(e)=>{
            setDetail(e.target.value)
          }} />

          <button className='px-5 py-2 border-2 font-medium rounded-2xl bg-red-600 border-white text-black outline-none'>Add Notes</button>

        </div>
      </form>
      </div> 
      

      <div id='div2' className='min-h-screen bg-black w-[85%] text-center mt-30'>
        <h1 className='text-4xl font-bold text-decoration-line: underline'>Recent Notes</h1>

        <div className='flex items-center p-5 mt-10 gap-5 flex-wrap justify-center overflow-auto'>
          {task.map(function(elem,idx){
            return <div key={idx} className='h-70 w-70 rounded-2xl bg-gray-300 text-black flex flex-col justify-between '>
              <div>
                <h3 className='text-3xl font-bold p-5'>{elem.title}</h3>
                <p className='text-xl'>{elem.detail}</p>
              </div>
              
              <div>
                <button onClick={()=>{
                  deleteNote(idx)
                }} className='py-3 px-10 rounded-2xl bg-red-600 text-black mb-7 border-2 active:scale-95 font-bold cursor-pointer'>Delete</button>
              </div>
              
            </div>
          })}
        </div> 

      </div>

    

    </div>
  )
}

export default App