

import Navbar from './Components/Navbar/Navbar';
import {BrowserRouter as Router,Switch,Route} from "react-router-dom";
import'./App.css'
import Home from './Components/Home/pages/Home';
import About from './Components/About/About';
import Gallery from './Components/Gallery/Gallery';
import Destination from './Components/Destination/Destination';
import SinglePages from './SinglePage/SinglePages';
import Blog from './Components/Blog/Blog';
import BlogSingle from './Components/Blog/blog-single-page/Blogsingle';
import Reviews from './Components/Reviews/Reviews';
import Contact from './Components/Contact/Contact';
import Login from './Components/Login/Login';
import Register from './Components/Login/Register';



function App() {
  return (
    <div className="App">
      
      <Router>
        <Navbar/>
       <Switch>
       
      <Route path='/' exact component={Home}></Route>
      <Route path = '/about' exact component = {About}></Route>
      <Route path = '/gallery' exact component = {Gallery}></Route>
      <Route path = '/destination' exact component = {Destination}></Route>
      <Route path = '/singlepage/:id' exact component = {SinglePages}></Route>
      <Route path = '/blog' exact component = {Blog}></Route>
      <Route path = '/blogsingle/:id' exact component = {BlogSingle}></Route>
      <Route path = '/reviews' exact component = {Reviews}></Route>
      <Route path = '/contact' exact component = {Contact}></Route>
      <Route path = '/sign-in' exact component = {Login }></Route>
       <Route path = '/register' exact component = {Register}></Route>

      </Switch>

      </Router>
     
     
    </div>
  );
}

export default App;
