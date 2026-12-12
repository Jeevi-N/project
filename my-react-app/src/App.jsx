
// // // // // // // function App() {
// // // // // // //   return (
// // // // // // //     <div className="container">
// // // // // // //       <div className="top-bar">
// // // // // // //         <div className="contact-info">
// // // // // // //           <span>☎ +67832906</span>
// // // // // // //           <span>✉ contact@email.com</span>
// // // // // // //         </div>

// // // // // // //       </div>
// // // // // // //       <div classname="social-icons">
// // // // // // //         <span>ⓕ</span>
// // // // // // //         <span>𝕏</span>
// // // // // // //         <span>🅾</span>
// // // // // // //         <span>🌐︎</span>
// // // // // // //       </div>
          
// // // // // // //      <nav classname = "nav-bar">
// // // // // // //       <div classname="logo">
// // // // // // //         Root <span>.</span>
// // // // // // //       </div>
// // // // // // //       <ul>
// // // // // // //         <li><a href="#home"classname="active">Home</a></li>
// // // // // // //         <li><a href="#about">ABOUT</a></li>
// // // // // // //         <li><a href="#services">SERVICES</a></li>
// // // // // // //         <li><a href="#contact">CONTACT</a></li>
// // // // // // //       </ul>
// // // // // // //          </nav>
// // // // // // //          <section classname="hero"id="home">
// // // // // // //           <div classname="hero-content">
// // // // // // //             <h1>WELCOME
// // // // // // //             </h1>
// // // // // // //             <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatibus, voluptate.</p>
// // // // // // //             <div classname ="button">
// // // // // // //           </div>
// // // // // // //           </div>
// // // // // // //          </section>
// // // // // // //          </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default App;
// // // // // //import Home from"./components/Home";
// // // // // // import About from"./components/About";
// // // // // // import Contact from "./components/Contact";

// // // // // // function App()
// // // // // // {
// // // // // //   return(
// // // // // //     <>
// // // // // //     <Home name="jeevi"/>
// // // // // //     <About Name="student"/>
// // // // // //     <Contact name="9698913012"/>
// // // // // //    </>
// // // // // //   );
// // // // // // }
// // // // // // export default App;
// // // // // import Product from"./components/Product";
// // // // // import Brand from"./components/Brand";
// // // // // import Price from"./components/Price";
// // // // // import Color from"./components/Color";
// // // // // function App()
// // // // //  {
// // // // //  return(
// // // // // <>
// // // // //    <Product name="Pencil"/>
// // // // //    <Brand name = "Natraj"/>
// // // // //    <Price name="5"/> 
// // // // //    <Color name="Red"/>
   
// // // // //   </>
// // // // //   );
// // // // // }
// // // // //  export default App;
// // // // import{useState}from"react";
// // // // function App(){
// // // //   const[count,setCount]=useState(0);
// // // //   return(
// // // //     <div>
// // // //       <h1>Counter:{count}</h1>
// // // //       <button onClick={()=>setCount(count+1)}>
// // // //         Increment
// // // //       </button>
// // // //       <button onClick={()=>setCount(count-1)}>
// // // //         Decrement
// // // //       </button>
// // // //       <button onClick={()=>setCount(0)}>
// // // //         Reset
// // // //       </button>
// // // //     </div>
// // // //   );
// // // // }
// // // // export default App;
// // // import React,{useState}from"react";
// // // function App(){
// // //   const[Color,setColor]=useState("white");
// // //   return(
// // //     <div style={{backgroundColor:Color,padding:"100px"}}>
// // //       <h1>Color changing application</h1>
// // //       <button onClick={()=>setColor("red")}>red</button>
// // // <button onClick={()=>setColor("maroon")}>maroon</button>
// // // <button onClick={()=>setColor("skyblue")}>skyblue</button>
// // // <button onClick={()=>setColor("pink")}>pink</button>
// // // </div>
// // //   );
// // // }
// // // export default App;
// import{useState}from"react";
//  function App()
//  {
//    const[show,setShow]=useState(false);
//    return(
//    <div>
//       <input type={show?"text":"password"}placeholder="Ener Password"/>
//        <button onClick={()=>setShow(!show)}>{show?"hide":"show"}</button>
//   </div>
//   );
// }
//  export default App;


// import{useState}from"react";
// function App()
// {
//   const[name,setName]=useState("");
// return(
//   <div>
//   <h2> Onchange example</h2>
//   <input type="text" onChange={(e)=>{setName(e.target.value)}}
//   placeholder="Enter your Name:"/>
//   <h3>Hello{name}</h3>
//   </div>
// );
// }
//   export default App;   

//  function App()
//  {
//   function handleSubmit(e)
//   {
//     e.preventDefault();
//     alert("submitted successfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text"placeholder="Enter Name"/><br/>
//       <input type="text"placeholder="Enter age"/><br/>
//       <button type="submit">submit</button>
//     </form>
//   );
//  }   
//  export default App;
// import react,{useState,useEffect}from "react";
// function App(){
//   const[count,setCount]=useState(0);
//   useEffect(()=>{
//     document.title="count:"+count;

//   },[count]);
//   return(
//     <div>
//     <div>    
//       <img src="/imgs.jpg" alt="Photo" width="100"/><br/>
//     <button onClick={()=>setCount(count  +1)}>+ </button>
//          ADD
//     <button onClick={()=>setCount(count  -1)}>- </button>
//     </div>  
//   <div> 
//     <img src="/images.jpg" alt="Photo" width="100"/>  <br/>
//     <button onClick={()=>setCount(count  +1)}>+ </button>
//          ADD
//     <button onClick={()=>setCount(count  -1)}>- </button>
//     </div>  
//           <div> 
//             <img src="/images (1).jpg" alt="Photo" width="100"/> <br/>   
//     <button onClick={()=>setCount(count  +1)}>+ </button>
//          ADD
//     <button onClick={()=>setCount(count  -1)}>- </button>
//     </div>  
         
//        <h2>Add to cart {count}</h2>
//     </div>
//   );
// }
// export default App;

// function App(){  
//   const isLoggedIn=false;
//   if(isLoggedIn){
//     return<h2>Welcome User</h2>;

//   }else{
//     return <h2>Please Login</h2>;
//   }
// }
// export default App;
// import{BrowserRouter,Router,Route,Link}from"react-router-dom";
// import Home from "./components/Home";
// import About from"./components/About";
// import Contact from"./components/<Contact";
// import Login from"./components/Login";
// function App(){
//   return(
//     <BrowserRouter>
//     <nav>
//       <Link to="/">Home</Link>|
//       <Link to="/about">About</Link>|
//       <link to="/contact"></link>|
//       <link to="/login">Login</link>|
//        </nav>
//        <routes>
//         <route path="/"element={<home/>}/>
//         <route path="/about"element={<about/>}/>
//         <route path="/contact"element={<contact/>}/>
//         <route path="/login"element={<login/>}/>

//        </routes>
//        </BrowserRouter>
//   );
// }
// export default App;


import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./components/Dashboard";
import Events from "./components/Events";
import Notices from "./components/Notices";
import Profile from "./components/Profile";
import Register from "./components/Register";
import Login from "./components/Login";
import StudentSupport from "./components/StudentSupport";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <h2>Campus Connect</h2>

          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/events">Events</Link>
            <Link to="/notices">Notices</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/support">Support</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/support" element={<StudentSupport />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;


