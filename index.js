const express = require('express')
const path = require('path')
const multer = require('multer')

const app = express()
const mongoose = require("mongoose")
const cripto = require('crypto')
const { MongoClient } = require('mongodb')
const session = require("express-session")
const Bcrypt = require("bcrypt")
app.set('trust proxy', 1)
require('dotenv').config()
const http = require('http').createServer(app)
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')
app.use(express.static("public"))
app.use(session({
secret:process.env.SESSION_SECRET,
resave: false,
saveUninitialized:false,
rolling:true,
cookie:{
    httpOnly: true,
    secure:false,
    sameSite:"lax",
    maxAge: 1000*60*60*24*30
}
}))
mongoose.connect("mongodb+srv://pedrohenriquemagalhaes3244_db_user:MLPD31415pi@cluster0.y0ib7sf.mongodb.net/Brizzio")
const schema = new mongoose.Schema({
url:String,
position: Number,
category: String
})
const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    password:{
        type: String,
        required:true
    },
    role:{
        type:String,

    }
})
const img = mongoose.model("img", schema, 'imgs')
const user = mongoose.model("user", userSchema, 'users')
 /*Bcrypt.hash('2507Whisky',12).then(hash =>{(
user.create({
    email:"brizzioarq@gmail.com",
    password: hash,
    role:"admin"
})
  ) })
*/
const serverImgs = path.join(__dirname, 'imgs')
const storage = multer.diskStorage({
    destination: (req,file,cb) =>{
        cb(null, "public/imgs/")
    },
    filename: (req,file,cb) =>
    {cb(null,cripto.randomUUID() + performance.now()+path.extname(file.originalname))
    }
  })  
const upload = multer({
storage,
})






 http.listen(process.env.PORT || 2000,()=> {
  console.log("connected")
 })
 app.post('/login',upload.none(), async(req,res)=>{
    const {email , senha} = req.body

 
   const userc = await user.findOne({email:email})
   console.log(userc)
   if(!userc){
    res.status()
   }
const senhac = await Bcrypt.compare(senha,userc.password)
console.log(senhac)
if(!senhac){
 res.status()   
}
req.session.userId = userc._id.toString()

  res.redirect('/home')



})
function protectLogin(req,res,next){
  
    if(!req.session.userId){
        return res.redirect('/login')
    }
    next()
}
app.post('/galery', protectLogin,upload.array("img"), async(req,res)=>{
    const replace = req.body.category

  if(req.files){
   const pos = await img.findOne({ category:replace}
     
   )
    .sort({
        position: -1
      })
      .select("position")

    let lastind = pos ?pos.position + 1 : 0
    
    const arrayimg = req.files.map((arq,index)=>({

url: arq.filename,
position:lastind + index,
category:replace
})

)
await img.insertMany(arrayimg)
res.json({
      url: arrayimg

  })
}


})
app.post('/change', protectLogin, async(req,res)=>{
    const session = await mongoose.startSession()
    const replace = req.body.index
    const pos = req.body.pos
    const category = req.body.category
    if(!category){
        category[0] = "all"
    }
console.log(replace)
let ordList = [...replace].sort((a,b)=>b-a)
let imgArray = []
let imgArray2 = []
let rangeLimit = pos[0]
let count = 0
 const file = await img.find({ category:category}
     
   ) .sort({
        position: -1
      })
let replaceInd 
      let limitElement
      let firstElement 
      let range = []
      let firstLimitTaken
      let acres
      let acres2
      let counterMore = []
      let counterLess = []
     let limitTaken
     let flag
    let counterMoreLimit
    let counterLessLimit
      replace.forEach(element => {
        if(element> rangeLimit){
        counterMore.push(element)
        } else if(element<rangeLimit){
        counterLess.push(element)
        }else if(element===rangeLimit){
        counterMore.push(element)
         counterLess.push(element)
         limitTaken = true
        }
      });
      if(limitTaken){
      counterMoreLimit = counterMore.indexOf(rangeLimit)
      counterLessLimit = counterLess.indexOf(rangeLimit)
      }
ordList.forEach((e,i) => {
   
  firstElement = file.findIndex(el => el.position === e)
      console.log(e)
      console.log(file)
     
      if(rangeLimit>e){
       let lessOrdered = [...counterLess].sort((a,b)=>b-a)
         replaceInd = counterLess.indexOf(e)
          acres2 =  pos[0] - replaceInd
        
         
      console.log(lessOrdered.indexOf(e))
       if(lessOrdered.indexOf(e)!==0){
       limitElement = file.findIndex(ele => ele.position === lessOrdered[lessOrdered.indexOf(e)-1])+1
       
      
       } else {
        limitElement = file.findIndex(elem => elem.position ===rangeLimit)
        if(firstLimitTaken || limitTaken){
            limitElement=limitElement+1      
}}
       console.log(limitElement)
       console.log(firstElement)
      range = file.slice(limitElement, firstElement).map(element => element._id)
      
      console.log(range)
     if(firstLimitTaken || limitTaken){
        count = ordList.length - i
        acres = count
        acres2 = acres2-1
       
      } else {
         acres = replace.length - i
       
      }
      console.log("acrescimo",acres)
      console.log(acres2)
      if(range){
imgArray.push({
updateMany: {
filter :{
    _id: { $in : range},
    
    
},
 update: {$inc: {position:-(acres)}}

}

}
),
imgArray2.push({

updateOne: {
    filter:{_id:file[firstElement]._id},
    update: {$set : {position: acres2}}
}
},
)  
      }
}else if(rangeLimit<e) {
    flag = true
let moreOrdered = [...counterMore].sort((a,b)=>b-a)
    replaceInd = counterMore.indexOf(e)
    
        acres = 1+i
        acres2 =  pos[0] + replaceInd
     
      if(moreOrdered.indexOf(e)!==counterMore.length -1){
       limitElement = file.findIndex(ele => ele.position === moreOrdered[i+1])
    } else {
        limitElement = file.findIndex(elem => elem.position ===rangeLimit)+1
        if(firstLimitTaken || limitTaken){
            limitElement=limitElement-1
          
        }
        firstLimitTaken = true
       }
       console.log(limitElement)
       console.log(firstElement)
      range = file.slice(firstElement+1, limitElement).map(element => element._id)
     
      console.log(range)
      
      if(range){
      imgArray.push({
updateMany: {
filter :{
    _id: { $in : range},
    
    
},
 update: {$inc: {position:(acres)}}

}

      })
    }
     
imgArray2.push({

updateOne: {
    filter:{_id:file[firstElement]._id},
    update: {$set : {position:acres2}}
}
},
)  

} else if(rangeLimit===e){
    if(flag){
   acres2 =  pos[0] + counterMoreLimit
    }else{
    acres2 = pos[0]- counterLessLimit
    }
    imgArray2.push({

updateOne: {
    filter:{_id:file[firstElement]._id},
    update: {$set : {position:acres2}}
}
},
)  
}

}); 
await session.withTransaction(async () =>{
await img.bulkWrite([...imgArray, ...imgArray2], {session})

})

res.json({
     
      index: req.body
})


})

app.post('/home', protectLogin, upload.array('img1'), async (req,res) =>{
    console.log(req.body)
    console.log(req.files)
const files = req.files
const category = req.body.category1
console.log(category)
let updateFiles = []
if(Array.isArray(category)){
category.forEach((e,i) => {
  updateFiles.push({
    updateOne: {
        filter:{
            category:"category" + String(e)
        } , update:{
            $set:{
            url: req.files[i].filename
            }
        }
    }
  })  
});
}else{
updateFiles.push({
    updateOne: {
        filter:{
            category:"category" + category
        } , update:{
            $set:{
            url: req.files[0].filename
            }
        }
    }
  })  
}
await img.bulkWrite(updateFiles)
res.sendStatus()
})
app.get('/home', protectLogin, async function(req,res){
   try{
   const files = await img.find({category:{$regex:'category'}})
   .sort({
    position: 1
   })
  
   
     

    res.render('home.ejs', {
        title: 'title',
       files: files
        
    })
   
}catch{
    res.status(500).send('erro')
}
})  
    app.get('/galery', protectLogin, async function(req,res){
   try{
    console.log(req.query.category)
    let find = req.query.category
  
    if(!find ){
   find= "all"
   
    }
    console.log(find)
    const files = await img.find({category:find})
    .sort({
        position: -1
      })
      if(!req.query.category){
     res.render('list.ejs', {
        title: 'title',
        files: files,
       
    })
}else{
 res.render('galery.ejs', {
        title: 'title',
        files: files,
       
    })   
}
}catch{
    res.status(500).send('erro')
}
 
  })
      app.get('/login', async function(req,res){
   try{
   
     res.render('login.ejs', {
        title: 'title',
      
       
    })

 }catch{
    res.status(500).send('erro')
}
 
  })
   app.get('/', async function(req,res){
   try{
    console.log(req.query.category)
    let find = req.query.category
  
    if(!find ){
   find= "all"
   
    }
    console.log(find)
    const files = await img.find({category:find})
    .sort({
        position: -1
      })
      if(!req.query.category){
     res.render('ImgsList.ejs', {
        title: 'title',
        files: files,
       
    })
}else{
 res.render('galery.ejs', {
        title: 'title',
        files: files,
       
    })   
}
}catch{
    res.status(500).send('erro')
}
 
  })