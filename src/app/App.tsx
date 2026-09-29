import { Toaster } from 'react-hot-toast';
import MainRouter from './router/MainRouter';
import { ThemeProvider } from '@mui/material';
import { muiTheme } from '@/shared/mui';

const App = () => {

  return (
    <ThemeProvider theme={muiTheme}>
      <Toaster position="bottom-center" reverseOrder={false} />
      {/* Toaster secundário, canto inferior direito, z-index abaixo do
          default acima — reservado pra notificações "de foco" que não devem
          se perder na correria do toast padrão nem some sozinhas (ex:
          conquistas do progresso do evento, ver useTaskToast). Toasts só
          chegam aqui explicitamente via { toasterId: "feature" }. */}
      <Toaster
        toasterId="feature"
        position="bottom-right"
        reverseOrder={false}
        containerStyle={{ zIndex: 9900 }}
      />
      <MainRouter/>
    </ThemeProvider>
  )
}

export default App;
