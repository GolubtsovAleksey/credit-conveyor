import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LoanPage } from './pages/LoanPage';

/**
 * Корневой компонент с настройкой маршрутизации - React Router.
 * Перенаправляет с главной "/" на страницу кредитной карты "/loan".
 */
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/loan" replace />} />
        <Route path="/loan" element={<LoanPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
