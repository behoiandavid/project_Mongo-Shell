db.createCollection("assignments");

db.assignments.insertMany([
    { name: "Anna", subject: "Math", score: 82 },
    { name: "Bohdan", subject: "Physics", score: 76 },
    { name: "Iryna", subject: "History", score: 90 },
    { name: "Dmytro", subject: "Chemistry", score: 68 },
    { name: "Olha", subject: "Math", score: 85 }
]);

print("=== Студенти з балом > 80 ===");
printjson(db.assignments.find({ score: { $gt: 80 } }).toArray());

db.assignments.updateOne(
    { score: { $lt: 85 } },
    { $inc: { score: 5 } }
);


const lowestStudent = db.assignments.find().sort({ score: 1 }).limit(1).toArray()[0];
if (lowestStudent) {
    db.assignments.deleteOne({ _id: lowestStudent._id });
}


print("=== Ім’я та бали студентів ===");
printjson(db.assignments.find({}, { name: 1, score: 1, _id: 0 }).toArray());


print("=== Середній бал за предметом ===");
printjson(
    db.assignments.aggregate([
        { $group: { _id: "$subject", averageScore: { $avg: "$score" } } }
    ]).toArray()
);

print("=== Предмети зі середнім балом > 75 ===");
printjson(
    db.assignments.aggregate([
        { $group: { _id: "$subject", averageScore: { $avg: "$score" } } },
        { $match: { averageScore: { $gt: 75 } } }
    ]).toArray()
);

db.assignments.createIndex({ name: 1 }, { unique: true });

print("=== Пошук студентів, ім’я яких починається на 'A' ===");
printjson(db.assignments.find({ name: { $regex: /^A/ } }).toArray());


print("=== Пояснення запиту (explain) ===");
printjson(db.assignments.find({ name: { $regex: /^A/ } }).explain("executionStats"));