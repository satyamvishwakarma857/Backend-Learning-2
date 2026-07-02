const add = (req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html'});  
  res.write('<h1>Addition</h1>'); 
  res.write('<form action="/add-number" method="POST">');
  res.write('<input type="number" name="num1" placeholder="Enter first number"><br>');
  res.write('<input type="number" name="num2" placeholder="Enter second number"><br>');
  res.write('<button type="submit">Add</button>');
  res.write('</form>');
}
export default add;