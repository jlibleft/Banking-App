import { Home } from './pages/home'
import { SignIn } from './pages/sign_in'
import {HashRouter as Router, Routes, Route} from 'react-router-dom'

function App() {
  return(
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signin' element={<SignIn/>}/>
      </Routes>
    </Router>
  )
  
}

export default App
