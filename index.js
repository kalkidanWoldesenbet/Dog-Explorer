import express from"express";
import axios from "axios";
import bodyParser from "body-parser";


const port= 3000;
const app= express();
const API_URL="https://dog.ceo/api";


app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

app.get("/",async(req,res)=>{
    try {
        const breedResponse= await axios.get(API_URL+"/breeds/list/all");
        const breeds = Object.keys(breedResponse.data.message);

        const imageResponse = await axios.get(API_URL+"/breeds/image/random/3");
        res.render("index.ejs",{
            breeds,
            images: imageResponse.data.message,
            selectedBreed: null,
            error:null,
        });
    } catch (error) {
        res.render("index", {
        breeds: [],
        images: [],
        selectedBreed: null,
        error: "Failed to load data",
        }); 
    }

});

app.post("/breed", async(req,res)=>{
  const breed= req.body.breed;
  try {
        const breedResponse= await axios.get(API_URL+"/breeds/list/all");
        const breeds = Object.keys(breedResponse.data.message);

        const imageResponse = await axios.get(`${API_URL}/breed/${breed}/images/random/6`);
        res.render("index.ejs",{
            breeds,
            images: imageResponse.data.message,
            selectedBreed: breed,
            error:null,
        });
    } catch (error) {
        res.render("index", {
        breeds: [],
        images: [],
        selectedBreed: null,
        error: "Failed to load data",
        }); 
    } 
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});

