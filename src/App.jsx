import "./App.css";
import Form from "./components/Form";
import "./components/ProfileCard";
import ContextProvider from "./context/ContextProvider";
import HomePage from "./pages/HomePage";
function App() {
  return (
    <ContextProvider>
      <div className=" flex flex-col m-2 gap-5">
        <Form/>
        <HomePage/>

      </div>
    </ContextProvider>
  );
}

export default App;
