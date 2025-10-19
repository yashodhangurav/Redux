import Todo from './components/todo';
import './App.css';
import {Provider} from 'react-redux';
import { store } from './app/store';

function App() {

  return ( //all the component which needs access to the Redux store should be wrapped inside the Provider component.
    <>
     <Provider store={store}> 
        <Todo/>
      </Provider>
    </>
  )
}

export default App
