import add from './add.js';
import home from './home.js';
import addNumber from './addNumber.js';
const handler = (req,res)=>{
  console.log(req.url);

  if(req.url === '/'){
    home(req,res);

   }
   else if(req.url === '/add'){
    add(req,res);

   }
   else if(req.url === '/add-number' && req.method === 'POST'){
    addNumber(req,res);
    
   }

   
  
   else{res.write('<h1>Page not found</h1>');}

}
export default handler; 