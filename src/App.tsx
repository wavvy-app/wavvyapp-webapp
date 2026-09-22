import { BrowserRouter as Router } from 'react-router-dom';

import '@/styles/globals.css';
import { initTheme } from '@/theme';
import { Toaster } from '@/components/ui/Sonner';
import UserState from './context/user/userState';
import AppState from './context/app/appState';
import MainRoutes from './routes/routes';
import { AppErrorBoundary } from '@/components/base/common/error-boubdary';
import ReactQueryProvider from '@/services/tanstack/ReactQueryProvider';
import { IsDevBanner } from '@/components/dev/is-dev-banner';

initTheme('light');

function App() {
    return (
        <AppErrorBoundary>
            <ReactQueryProvider>
                <IsDevBanner />
                <Router>
                    <UserState>
                        <AppState>
                            <MainRoutes />
                        </AppState>
                    </UserState>
                </Router>
                <Toaster position="top-right" />
            </ReactQueryProvider>
        </AppErrorBoundary>
    );
}

export default App;
