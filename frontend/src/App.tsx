import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LoanPage } from './pages/LoanPage';

/**
 * Тут создал Маршрутизатор - React Router.
 * Перекинет с главной "/" на страницу кредитной карты "/loan".
 */
export function App() {
  return (
      // BrowserRouter - подключает библиотеку react-router-dom и следит за адресной строкой браузера через History API
      // replace - заменяет запись в истории браузера, чтобы при нажатии кнопки «Назад» не застрять в бесконечном цикле редиректов
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/loan" replace />} />
        <Route path="/loan" element={<LoanPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
