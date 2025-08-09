import express from 'express'
const app=express();
app.use(express.json());
const port=3000;
let TeaList=[];
let nextID=1;
//Create
app.get('/',(req,res)=>{
    res.status(200).send(`Hello`);
});
app.post('/teas',(req,res)=>{
    const {name,price}=req.body;
    let tea={id:nextID++,name, price};
    TeaList.push(tea);
    res.status(201).send(tea);
});
//Read
app.get('/teas',(req,res)=>{
    return res.status(200).send(TeaList);
});
app.get('/teas/:id',(req,res)=>{
    const TeaID=parseInt(req.params.id);
    const ourTea=TeaList.find(t=>t.id === TeaID);
    if(!ourTea){
        return res.status(404).send("Tea Not found");
    }
    return res.status(200).send(ourTea);
});
//Update
app.put('/teas/:id',(req,res)=>{
    const TeaID=parseInt(req.params.id);
    const ourTea=TeaList.find(t=>t.id === TeaID);
    const {name,price}=req.body;
    if(!ourTea){
        return res.status(404).send("Tea Not found!");
    }
    ourTea.name=name;
    ourTea.price=price;
    res.status(200).send(ourTea);
});
//Delete tea
app.delete('/teas/:id',(req,res)=>{
    const TeaID=parseInt(req.params.id);
    const bef=TeaList.length;
    TeaList=TeaList.filter(t=>t.id !== TeaID);
    const aft=TeaList.length;
    if(bef===aft){
        return res.status(404).send("Tea Not found!");
    }
    res.status(200).send(TeaList);
});
app.listen(port,()=>{
    console.log(`Listening to ${port}`);
});