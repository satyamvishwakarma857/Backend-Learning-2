const home = (req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html'});  
  res.write('<h1>Welcome to my calculator</h1>');
  res.write('<a href="/add">Add</a><br>');
  res.end();  


}
export default home;  