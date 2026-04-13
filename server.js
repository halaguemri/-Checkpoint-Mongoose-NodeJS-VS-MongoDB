require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

// ==============================
// CONNECT TO DATABASE
// ==============================

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Check if connection is successful
mongoose.connection.on("connected", () => {
  console.log("✅ Connected to MongoDB");
});

// ==============================
// CREATE AND SAVE ONE PERSON
// ==============================

const createPerson = () => {
  const person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["pizza", "pasta"],
  });

  // Save the document
  person.save((err, data) => {
    if (err) return console.log(err);
    console.log("✅ Person saved:", data);
  });
};

// ==============================
// CREATE MANY PEOPLE
// ==============================

const createManyPeople = () => {
  const arrayOfPeople = [
    { name: "Alice", age: 30, favoriteFoods: ["burger"] },
    { name: "Bob", age: 22, favoriteFoods: ["burritos"] },
    { name: "Mary", age: 28, favoriteFoods: ["salad"] },
  ];

  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.log(err);
    console.log("✅ Multiple people created:", data);
  });
};

// ==============================
// FIND PEOPLE BY NAME
// ==============================

const findPeopleByName = (name) => {
  Person.find({ name: name }, (err, data) => {
    if (err) return console.log(err);
    console.log("🔍 Found people:", data);
  });
};

// ==============================
// FIND ONE BY FAVORITE FOOD
// ==============================

const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.log(err);
    console.log("🔍 Found one person:", data);
  });
};

// ==============================
// FIND BY ID
// ==============================

const findPersonById = (personId) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.log(err);
    console.log("🔍 Found by ID:", data);
  });
};

// ==============================
// FIND, EDIT, SAVE
// ==============================

const addFoodAndSave = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.log(err);

    // Add "hamburger" to favoriteFoods
    person.favoriteFoods.push("hamburger");

    // Save updated document
    person.save((err, updatedPerson) => {
      if (err) return console.log(err);
      console.log("✏️ Updated person:", updatedPerson);
    });
  });
};

// ==============================
// FIND ONE AND UPDATE
// ==============================

const updatePersonAge = (personName) => {
  Person.findOneAndUpdate(
    { name: personName }, // search
    { age: 20 }, // update
    { new: true }, // return updated doc
    (err, updatedDoc) => {
      if (err) return console.log(err);
      console.log("✏️ Updated age:", updatedDoc);
    }
  );
};

// ==============================
// DELETE ONE BY ID
// ==============================

const deletePersonById = (personId) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.log(err);
    console.log("🗑️ Removed person:", removedDoc);
  });
};

// ==============================
// DELETE MANY (Mary)
// ==============================

const deleteMary = () => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.log(err);
    console.log("🗑️ Delete result:", result);
  });
};

// ==============================
// CHAINED QUERY
// ==============================

const queryChain = () => {
  Person.find({ favoriteFoods: "burritos" }) // filter
    .sort({ name: 1 }) // sort by name
    .limit(2) // limit results
    .select("-age") // exclude age field
    .exec((err, data) => {
      if (err) return console.log(err);
      console.log("📊 Final query result:", data);
    });
};

// ==============================
// CALL FUNCTIONS (TEST)
// ==============================

// Uncomment one function at a time to test

// createPerson();
// createManyPeople();
// findPeopleByName("Alice");
// findOneByFood("burritos");
// findPersonById("YOUR_ID_HERE");
// addFoodAndSave("YOUR_ID_HERE");
// updatePersonAge("Alice");
// deletePersonById("YOUR_ID_HERE");
// deleteMary();
// queryChain();