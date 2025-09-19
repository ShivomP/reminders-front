import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState(null)
  const [error, setError] =  useState(null)
  const [loading, setLoading] = useState(true)
  const [updateId, setUpdateId] = useState(null)
 
  // get request
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/tasks')
        if (!response.ok) {
          throw new Error(`Htttp error status: ${response}`)
        }

        const result = await response.json()
        setData(result)
      } catch (e) {
        setError(e)
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchData()
  })

  // put request
  const sendTask = async (event) => {
    event.preventDefault()
    const input = document.getElementById('task--input')
    const task = input.value.trim()

    if (task !== '') {
      try {
        const response = await fetch('http://localhost:5000/upsertTask', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ task })
        })
        

        if (!response.ok) {
          throw new Error(`Http error, status : ${response.status}`)
        }

      } catch (e) {
        setError(e)
        console.log(error)
      } finally {
        input.value = ''
      }
    } else {
      alert("can't create empty task")
    }
  }

  // you can pass the id in the onclick listener for delete, same thing for edit

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/deleteTask/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error(`Http error, status : ${response.status}`)
      }

    } catch (e) {
      setError(e)
      console.log(error)
    }
  }

  const updateTask = async (id) => {
    const input = document.getElementById('task--edit')
    const task = input.value.trim()

    if (task !== '') {
      try {
        const resposne = await fetch('http://localhost:5000/upsertTask', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id, task})
        })

        if (!resposne.ok) {
          throw new Error(`Http error, status : ${resposne.status}`)
        }

      } catch (e) {
        setError(e)
        console.log(error)
      } finally {
        input.value = ''
        const up = document.getElementById('mod')
        up.style.display = 'none'
        setUpdateId(null)
      }
    } else {
      alert("can't edit to blank task")
    }
  }

  function getID(id) {
    const up = document.getElementById('mod')
    up.style.display = 'block'
    setUpdateId(id)
  }

  return (
    <>
      <section>
        <div className="container">
            <div className="row">
                <div className="wrapper">
                    <h1>
                        Reminders
                    </h1>
                    <div className="input__wrapper">
                        <input type="text" className="text__input" id="task--input"/>
                        <button id="create" onClick={sendTask}>
                          Create
                        </button>
                    </div>
                    <ul className="items">
                      {loading ? <p>loading</p> :
                        data.map((d) => (
                          <li key={d.id} className="list__item">
                            <p className="item__text">
                              {d.task}
                            </p>
                            <div className="button__wrapper">
                            <button className="edit" onClick={() => {getID(d.id)}}>
                                Edit
                            </button>
                            <button className="delete" onClick={() => {deleteTask(d.id)}}>
                                Delete
                            </button>
                            </div>
                          </li>
                        ))
                      }
                    </ul>
                    <div className="input__wrapper" id="mod">
                        <input type="text" className="text__input" id="task--edit"/>
                        <button id="save" onClick={() => {updateTask(updateId)}}>
                          Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  );
}

export default App;
