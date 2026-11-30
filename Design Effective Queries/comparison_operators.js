// use sample_supplies

// Find all documents in the "sales" collection where the "items.price" field is greater than 50
db.sales.find({"items.price": {$gt: 50}})

// Find all documents in the "sales" collection where the "items.price" field is greater than or equal to 50
db.sales.find({"items.price": {$gte: 50}})



// Find all documents in the "sales" collection where the "items.price" field is less than 50
db.sales.find({"items.price": {$lt: 50}})

// Find all documents in the "sales" collection where the "items.price" field is less than or equal to 50
db.sales.find({"items.price": {$lte: 50}})