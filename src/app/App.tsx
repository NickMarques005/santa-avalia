import { Toaster } from 'react-hot-toast';
import MainRouter from './router/MainRouter';
import { ThemeProvider } from '@mui/material';
import { muiTheme } from '@/shared/mui';

const App = () => {

  return (
    <ThemeProvider theme={muiTheme}>
      <Toaster position="bottom-center" reverseOrder={false} />
      <MainRouter/>
    </ThemeProvider>
  )
}

export default App;
