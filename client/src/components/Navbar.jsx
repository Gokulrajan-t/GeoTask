function Navbar(){

const user=JSON.parse(localStorage.getItem("user"));

return(

<div className="navbar">

<h2>📍 GeoTask</h2>

<h3>{user?.name}</h3>

</div>

);

}

export default Navbar;