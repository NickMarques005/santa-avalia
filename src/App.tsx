import { Toaster } from 'react-hot-toast';
import './App.css'
import MainRouter from './router/MainRouter';

const App = () => {

  return (
    <>
      <Toaster position="bottom-center" reverseOrder={false} />
      <MainRouter/>
    </>
    
  )
}

export default App;
