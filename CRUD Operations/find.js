
// List all documents in the zips collection
db.zips.find()

// List all documents in the zips collection where the state is 'AZ'
db.zips.find({"state": 'AZ'})

// List all documents in the zips collection where city is 'PHOENIX' or 'CHICAGO'
db.zips.find({
    city: { $in: ['PHOENIX', 'CHICAGO']}
})

// Find one document matching the condition where the state is 'AZ'
db.zips.findOne({"state": {$eq: 'AZ'}})
db.zips.findOne({"state": 'AZ'})

