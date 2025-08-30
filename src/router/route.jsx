import { createBrowserRouter } from "react-router";
import Home from "../component/Home";

import MainLayout from "../layout/MainLayout";

import Founder from "../component/Founder";
import Program from "../component/Program";
import Proof from "../component/Proof";

 export const  Router= createBrowserRouter([
 
     {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
   
      { path: "about", Component: Founder},
      { path: "program", Component: Program},
      { path: "proof", Component: Proof},
    
    
    ],
  },

])