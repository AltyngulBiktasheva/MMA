import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../store/';
import { router } from '../constants/routes/routes';
import { AppProvider } from '../contexts/AppContext';

function App() {
  return (
      <Provider store={store}>
        <AppProvider>
          <RouterProvider router={router} />
        </AppProvider>
      </Provider>
  );
}

export default App;