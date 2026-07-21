import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard/Dashboard";
// import Home from "./pages/Home/Home";

function App() {
  return (
    <>
      <div className="max-w-7xl mx-auto">
        {/* <button className="btn btn-primary">sendly</button> */}
        <NavBar></NavBar>
        {/* <Home></Home> */}
        <Dashboard></Dashboard>
      </div>
    </>
  );
}

export default App;
