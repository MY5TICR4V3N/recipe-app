import {Route, Routes, BrowserRouter} from 'react-router-dom';
import Home from './pages/Home';
import { Toaster } from 'react-hot-toast';
import './index.css' // or './styles.css' depending on your file

const App = () => {
  return (
    <BrowserRouter>
    <div>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
