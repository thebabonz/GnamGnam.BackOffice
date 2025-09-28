import api from "api/index.ts";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import LoadingWrapper from "components/common/LoadingWrapper.tsx";
import ToastManager from "components/common/toasts/ToastManager.tsx";
import LocalizationProvider from "locales/localization-provider.tsx";
import { useEffect } from "react";
import { useAuthStore } from "store/authStore.tsx";
import ThemeProvider from "theme/index.tsx";
import Routes from "./routes/index.tsx";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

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
