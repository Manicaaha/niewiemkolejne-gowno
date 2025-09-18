import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState(["Programowanie w C#", "Angular dla początkujących", "Kurs Django"])

  const [name, setName] = useState('')
  const [nmbr, setNmbr] = useState('')
  const [course, setCourse] = useState('')

  const handleKurs = () => {
    const number = parseInt(nmbr)
    if(number < 1 || number > list.length){
      console.log('Nieprawidłowy numer kursu')
    }
    else{
      console.log(name)
      console.log(list[number - 1])
      const newList = [...list];
      newList.splice(number-1,1)
      setList(newList)
    }
    
  }

  const addCourse = () => {
    if (course) {
      setList([...list, course]); 
      setCourse(''); 
    } else {
      console.log('nie ma nazwy kursu')
    }
  }

  return (
    <>
    <div>
      <h2>Liczba kursów: {list.length}</h2>
      <ol>
        {
          list.map((kurs, index) => (
            <li key={index}>{kurs}</li>
          ))
        }
      </ol>
      <p>
        <label>Imię i nazwisko:</label><br></br>
      <input type='text' onChange={(e) => setName(e.target.value)}></input>
      </p>
      
      <p>
        <label>Numer kursu:</label><br></br>
      <input type='text' onChange={(e) => setNmbr(e.target.value)}></input>
      </p>

      <p><button type="button" className='btn btn-primary' onClick={handleKurs}>Zapisz do Kursu</button></p>
    </div>
      <p>
        <input type='text'onChange={(e) => setCourse(e.target.value)}></input><br></br>
        <button type="button" className='btn btn-primary' onClick={addCourse}>Add</button>
      </p>
      
    </>
  )
}

export default App
