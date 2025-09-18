const user = {
  firstName: "Alice",
  lastName: "Smith",
  age: 30,
  isStudent: false,
  favoriteColor: "green",
  greet: function() {
    console.log("hello, my name is" + this.firstName + " COOL GIRL " + this.lastName);
  },
  updateFavoriteColor: function(newColor) {
    this.favoriteColor = newColor;
  }
};
console.log(user.firstName); 
console.log(user["lastName"]);
user.age = 31; 
user.isStudent = true;

user.greet();

user.updateFavoriteColor("blue");
console.log(user.favoriteColor);