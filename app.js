const express = require('express')

const app = express()

const port = 3000

//check di sicurezza
app.get('/health', (req, res) => {
    res.json({ status: "Applicazione in funzione." })
})

//quarto punto
app.use(express.static('public'))

//primo punto
app.get('/', (req, res) => {
    res.send('Server del mio blog')
})


//secondo punto
const posts = [

    {
        titolo: "4 stagioni",
        contenuto: "cotto,funghi freschi,olive,carciofini",
        img: "img/pizza_4_stagioni.jpg",
        tags: ["cotto", "funghi", "olive", "carciofini"]
    },
    {
        titolo: "margherita",
        contenuto: "pomodoro,mozzarella,origano",
        img: "img/pizza_margherita.jpg",
        tags: ["pomodoro", "mozzarella", "origano"]
    },
    {
        titolo: "napoli",
        contenuto: "acciughe,capperi",
        img: "img/pizza_napoli.jpg",
        tags: ["acciughe", "capperi", "napoli"]
    },
    {
        titolo: "diavola",
        contenuto: "salame piccante",
        img: "img/pizza_diavola.jpg",
        tags: ["salame piccante", "diavola"]
    },
    {
        titolo: "boscaiola",
        contenuto: "bacon, funghi,grana",
        img: "img/pizza_boscaiola.jpg",
        tags: ["bacon", "funghi", "grana"]
    },
]

//terzo punto
app.get('/bacheca', (req, res) => {
    res.json(posts)
})


app.listen(port, () => {
    console.log("app lanciata sulla porta", port)
})