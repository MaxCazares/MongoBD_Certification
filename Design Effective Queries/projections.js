//use sample_training

db.inspections.find({sector: "Restaurant - 818"})

// Only select business_name and result fields from the documents that match the condition
db.inspections.find({sector: "Restaurant - 818"}, {business_name: 1, result:1, _id: 0})

// Exclude the date and address.zip fields from documents that match the condition
db.inspections.find({result: {$in: ["Pass", "Warning"]}}, {date: 0, "address.zip": 0})
