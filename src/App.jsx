import ChatComponent from './ChatComponent'
import LoginPage from "./loginPage.jsx";
import { Routes , Route} from 'react-router';
import IdBasedChatComponent from './IdBasedChatComponent.jsx';
function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<LoginPage/>} />
      <Route path="/chat" element = { <IdBasedChatComponent />}/>
     </Routes>
    </>
  )
}

export default App
