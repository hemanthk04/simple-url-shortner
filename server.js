const express = require("express");
const mongoose = require("mongoose");
const shortURL = require("./models/shortURL");
const app = express();

mongoose.connect("mongodb://localhost:27017/urlShortener");


app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: false}));

app.get('/', async(req,res)=>{
    const shortURLs = await shortURL.find();
    res.render('index', {shortURLs: shortURLs});
})


app.post('/shortURL', async(req,res)=>{
    await shortURL.create({
        fullUrl: req.body.fullUrl
    })
    res.redirect('/');
})

app.get('/:shortUrl', async(req,res)=>{
    const shortURLs = await shortURL.findOne({shortUrl: req.params.shortUrl});
    if(shortURLs == null){
        return res.sendStatus(404);
    }
    shortURLs.clicks++;
    shortURLs.save();
    res.redirect(shortURLs.fullUrl);
})

app.listen(process.env.PORT || 5000);
