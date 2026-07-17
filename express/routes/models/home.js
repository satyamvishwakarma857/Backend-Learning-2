import fs from "fs";
import path from "path";





export default class Home {
  constructor(name, price, location, rating) {
    this.name = name;
    this.price = price;
    this.location = location;
    this.rating = rating;
  }

  async save() {

    const filePath = path.join(process.cwd(), "data", "userInfo.json");

    try {

        let homes = [];

        try {
          //file read karne ki koshish karo
            const data = await fs.promises.readFile(filePath, "utf-8");
           
            //json ko array me convert kar do
            homes = JSON.parse(data);
            
        } catch (err) {
            // File nahi mili to empty array se start kar do
            homes = [];
        }
// nya home object ko homes array me add kar do
        homes.push(this);
        
        //dubara file me likh do
        await fs.promises.writeFile(
            filePath,
            JSON.stringify(homes, null, 2)
        );

    } catch (err) {
        console.log(err);
    }

}

// }

//   save() {
   
//     registeredHomes.push(this);
//     const filePath = path.join(process.cwd(), "data", "userInfo.json");
//     fs.writeFile(filePath, JSON.stringify(registeredHomes, null, 2), (err) => {
//       if (err) {
//         console.error("Failed to save home:", err);
//       } 
//     })
//   }

  

  static async getAllHomes() {
    const filePath = path.join(process.cwd(), "data", "userInfo.json");
    try{
      const data = await fs.promises.readFile(filePath, "utf8" );
    // console.log("Data read from file:", data);
    return JSON.parse(data);
    }
    catch(err){
      console.error("Failed to read homes:", err);
      return [];
    }
  
    

    // return registeredHomes; 
    // const filePath = path.join(process.cwd(), "data", "userInfo.json");

    // fs.readFile(filePath, "utf8", (err, data) => {
    //   if (err) {
    //     callback([]);
    //     return;
    //   }

    //   try {
    //     const parsedData = JSON.parse(data);
    //     callback(Array.isArray(parsedData) ? parsedData : []);
    //   } catch (error) {
    //     callback([]);
    //   }
    // });
  }
}
