import { useEffect } from 'react';
import { Title, Legend, Tooltip, BarElement, LinearScale, LineElement, PointElement, CategoryScale, Chart as ChartJS } from 'chart.js';

import api from './api';
import Routes from './routes';
import { ThemeProvider } from './design/theme';
import { LocalizationProvider } from './locales';
import { useAuthStore } from './store/authStore';
import { ToastManager } from './components/common/toasts';
import LoadingWrapper from './components/common/LoadingWrapper';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

function App() {
  const { setUser, accessToken: sessionToken } = useAuthStore();

  useEffect(() => {
    if (sessionToken) {
      api.auth.getUserData().then((res) => {
        setUser(res);
      });
    }
  }, []);

  return (
    <LocalizationProvider>
      <ThemeProvider>
        <ToastManager>
          <LoadingWrapper loading={false}>
            <Routes />
          </LoadingWrapper>
        </ToastManager>
      </ThemeProvider>
    </LocalizationProvider>
  );
}

export default App;
