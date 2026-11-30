// Update a single document in the movies collection by its _id and set the metacritic field to a new value.
db.movies.updateOne(
	{
		_id: ObjectId('573a13b5f29313caabd42722'),
	},

	{
		$set: {
			metacritic: 83,
		},
	},
);

// Update a document by its title and add a new genre to the genres array field.
db.movies.updateOne(
    { title: 'The Dark Knight' },
    { $push: { genres: 'Classic' } },
);

// Update a document by its title and set the topics field to a new array of values.
// If the document does not exist, create a new document with the specified title and topics.
db.movies.updateOne(
	{ title: 'The Developer Hub' },
	{ $set: { topics: ['databases', 'MongoDB'] } },
	{ upsert: true },
);