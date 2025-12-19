/*************************************
 * MongoDB & Mongoose Checkpoint
 * Final Version
 *************************************/

// Import mongoose
const mongoose = require("mongoose");

// Load environment variables
require("dotenv").config();

/*
 * Connect to MongoDB Atlas
 */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

/*************************************
 * Person Schema
 *************************************/
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is required
  },
  age: Number,
  favoriteFoods: [String], // array of strings
});

/*************************************
 * Person Model
 *************************************/
const Person = mongoose.model("Person", personSchema);

/*************************************
 * Create and Save One Person
 *************************************/
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Islem",
    age: 20,
    favoriteFoods: ["pizza", "pasta"],
  });

  person.save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

/*************************************
 * Create Many People
 *************************************/
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

/*************************************
 * Find People by Name
 *************************************/
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

/*************************************
 * Find One Person by Favorite Food
 *************************************/
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

/*************************************
 * Find Person by ID
 *************************************/
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

/*************************************
 * Find, Edit, Then Save
 *************************************/
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

/*************************************
 * Find One and Update
 *************************************/
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }, // return updated document
    (err, data) => {
      if (err) return done(err);
      done(null, data);
    }
  );
};

/*************************************
 * Remove One Person by ID
 *************************************/
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

/*************************************
 * Remove Many People
 *************************************/
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return done(err);
    done(null, result);
  });
};

/*************************************
 * Chain Search Query Helpers
 *************************************/
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })   // sort by name
    .limit(2)           // limit to 2 results
    .select("-age")     // hide age field
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

/*************************************
 * Export functions (for testing)
 *************************************/
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
