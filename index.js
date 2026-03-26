const express = require ("express")
const app = express ()
const port = 2078
const cors = require ('cors')

app.use(cors())
const musicList = [
    {
       song: "Calm Down",
       artist: "Rema",
       duration: "3:39",
       link:"https://audiomack.com/heisrema/song/calm-down" 
    },
    {
       song: "Essence",
       artist: "Wizkid ft. Tems",
       duration: "4:08",
       link:"https://audiomack.com/wizkid/song/essence" 
    },{
       song: "Last last ",
       artist: "Burna boy",
       duration: "2:52",
       link:"https://audiomack.com/burna-boy/song/last-last" 
    },{
       song: "Lonely At The Top",
       artist: "Asake",
       duration: "2:37",
       link:"https://audiomack.com/asakemusic/song/lonely-at-the-top" 
    },{
       song: "Rush",
       artist: "Ayra Starr",
       duration: "3:05",
       link:"https://audiomack.com/ayrastarr/song/rush" 
    },{
       song: "UNAVAILABLE",
       artist: "Davido ft. Musa Keys",
       duration: "2:50",
       link:"https://audiomack.com/davido/song/unavailable" 
    },{
       song: "soso",
       artist: "Omah Lay",
       duration: "3:03",
       link:"https://audiomack.com/omah-lay/song/soso" 
    },{
       song: "Asiwaju",
       artist: "Ruger",
       duration: "3:36",
       link:"https://audiomack.com/ruger/song/asiwaju" 
    },{
       song: "Aquafina",
       artist: "Young Jonn",
       duration: "2:53",
       link:"https://audiomack.com/young-jonn/song/aquafina" 
    },{
       song: "Soweto",
       artist: "Victony & Tempoe",
       duration: "2:27",
       link:"https://audiomack.com/victony/song/soweto" 
    },
]

app.get('/music', (req, res)=>{
    res.send(musicList)
})


app.listen(port, ()=>{
    console.log("Running");
    
})