import { useState } from 'react'
import './App.css'

function App() {
  const [country, setCountry] = useState("")
  const [pais, setPais] =useState("")
  const [data, setData] =useState({
    capital: "",
    region: "",
    population: "",
    flags: "",
  })

const buscarPais = (e) =>{
  e.preventDefault ()
  setCountry(pais)
  fetch(`https://restcountries.com/v3.1/name/${pais}`) 
.then(res => res.json())
.then(data => setData(data[0]));
}

  return (
    <>
    <h2>Buscar Paises</h2>
    <form>
      <label>Todo sobre tu pais a un click</label>
      <input type="text" placeholder="Ingresa un pais" name="pais"  value={pais}  onChange={(e) => setPais(e.target.value)}/>
      <button onClick={buscarPais}>Buscar</button>
    </form>
    <div>
      <h2>Pais: {country}</h2>
        <p>Capital: {data.capital}</p>
        <p>Región: {data.region}</p>
        <p>Poblacion: {data.population} habitamtes</p>
        <img src={data.flags.png} alt="" />
    </div>
    </>
  )
}

export default App
