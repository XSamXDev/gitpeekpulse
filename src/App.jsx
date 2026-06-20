import { Analytics } from "@vercel/analytics/react";
import "./App.css";
import Form from "./components/Form";
import "./components/ProfileCard";
import ContextProvider from "./context/ContextProvider";
import HomePage from "./pages/HomePage";
import {SpeedInsights} from '@vercel/speed-insights/react' 

function App() {
  return (
    <ContextProvider>
      <div className=" flex flex-col m-2 gap-5">
        <Form/>
        <HomePage/>
        <Analytics/>
        <SpeedInsights/>
        
      </div>
    </ContextProvider>
  );
}

export default App;
