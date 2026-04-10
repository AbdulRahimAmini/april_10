const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Schemas
const User = mongoose.model('User', new mongoose.Schema({
  username:String,
  password:String
}));

const Data = mongoose.model('Data', new mongoose.Schema({
  data:Object
}));

// Routes
app.post('/api/login', async(req,res)=>{
  try{
    const u = await User.findOne(req.body);
    res.json({ok: !!u});
  }catch{
    res.json({ok:false});
  }
});

app.post('/api/save', async(req,res)=>{
  try{
    await Data.deleteMany({});
    await Data.create({data:req.body});
    res.json({ok:true});
  }catch{
    res.json({ok:false});
  }
});

app.get('/api/load', async(req,res)=>{
  try{
    const d = await Data.findOne();
    res.json(d?d.data:{});
  }catch{
    res.json({});
  }
});

// ALWAYS START SERVER
app.listen(PORT, ()=>{
  console.log("Server running on "+PORT);
});

// SAFE Mongo
if(process.env.MONGO_URI){
  mongoose.connect(process.env.MONGO_URI)
    .then(()=>console.log("Mongo Connected"))
    .catch(err=>console.log("Mongo Error:",err.message));
} else {
  console.log("No Mongo URI - running without DB");
}
