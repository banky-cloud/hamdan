import { createBrowserRouter } from "react-router-dom";
import  Home from "./pages/home.jsx";
import Messages from "./pages/messages.jsx";
const  router= createBrowserRouter([
    {path:"/", element:<Home/>},
    {path:"/admin/messages", element:<Messages/>}
])
export default router