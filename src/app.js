require('dotenv').config();
const express = require('express');
const app = express();
const session = require('express-session');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const logger = require('morgan');
const db = require('./config/dbpostgres');
const port = process.env.PORT || 30102;

app.set('view engine','ejs');
app.set("views", "src/views");

app.use(logger('dev'));
app.use(express.static("src/public"));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({extended:true , limit: '10mb'}));
app.use(cors());
app.use(cookieParser());



app.use(session({
  secret: process.env.APP_COOKIE_NAME,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 horas
}));




 db.sync({ force: false })
.then(()=>{
    console.log(`✅ Base de datos conectada(${process.env.PG_DB_NAME})`);
        app.listen(port,()=>{
        console.log(`Servidor corriendo en http://localhost:${port}`);
    })
})
.catch(err => {
    console.error(`Error al conectar a la base de datos: ${err.message}`);
}); 
