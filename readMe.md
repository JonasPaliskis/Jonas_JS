nera ".env" filo, kuriame  yra MONGO_DB_URL ir PORT
MONGO_DB_URL
PORT

npm init -y
npm i mongoose
npm i dotenv
npm i express
npm i nodemon
npm i bcryptjs
npm i cors
npm i express-async-handler
npm i jsonwebtoken

npx nodemon app.js

GET /students/search?firstName=John
GET /students/search?surname=Smith
GET /students/search?course=2
GET /students/search?firstName=John&course=2

POST /students

{
    "firstName":"John",
    "surname":"Smith",
    "course":2
}

POST /subjects

{
    "studentId":"685c...",
    "name":"Database Systems",
    "credits":6
}

GET /students/search?firstName=john
GET /students/search?firstName=john

GET /students/search?course=2
GET /students/search?firstName=john&course=2