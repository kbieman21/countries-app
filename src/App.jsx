
import './App.css'
import CountryCard from './components/CountryCard'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'

function App() {


  return (
    <>
      <h1>Countries App</h1>
      <Routes>
        <Route path='/' element={<Home/>} />
         <Route path='/country/:code' element={<CountryCard/>} />
      </Routes>
      <Home/>
    </>
  )
}

export default App
