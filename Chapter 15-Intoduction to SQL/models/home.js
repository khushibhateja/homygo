// Core Modules
const db = require("../utils/databaseUtil");

module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl, description, id) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
    this.description = description;
    this.id = id;
  }

  // save() {
  //   return db.execute(`INSERT INTO homes(houseName, price, location, rating, photoUrl,description) VALUES 
  //     ('${this.houseName}',${this.price},'${this.location}',${this.rating},'${this.photoUrl}','${this.description}') `);
  // }

  // ')); DELETE TABLE homes;
  // If we write above query in our description,it will execute two queries and our complete table gets dropped.Hackers use this attack which is known as  SQL Injection Attack.To prevent this we use the below syntax for above save function

  save() {
    if (this.id) { // update
      return db.execute('UPDATE homes SET houseName=?, price=?, location=?, rating=?, photoUrl=?,description=? WHERE id=?', [this.houseName, this.price, this.location, this.rating, this.photoUrl, this.description, this.id]);
    } else { // insert
      return db.execute('INSERT INTO homes(houseName, price, location, rating, photoUrl,description) VALUES (?,?,?,?,?,?)', [this.houseName, this.price, this.location, this.rating, this.photoUrl, this.description]);
    }
  }

  static fetchAll() {
    return db.execute('SELECT * FROM homes');
  }

  static findById(homeId, callback) {
    return db.execute('SELECT * FROM homes WHERE id=?', [homeId]);
  }

  static deleteById(homeId, callback) {
    return db.execute('DELETE FROM homes WHERE id=?', [homeId]);

  }
};