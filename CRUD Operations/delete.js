// Delete a single document in the "podcasts" collection with a specific _id
db.podcasts.deleteOne({ _id: Objectid("6282c9862acb966e76bbf20a") })

// Delete all documents in the "podcasts" collection where the "category" field is "crime"
db.podcasts.deleteMany({category: "crime"})