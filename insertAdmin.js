const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./collegeevent.db");

db.run(
"INSERT INTO admin(username,password) VALUES(?,?)",
["admin","admin123"],
(err)=>{
if(err){
console.log(err.message);
}
else{
console.log("Admin Added Successfully");
}
db.close();
});