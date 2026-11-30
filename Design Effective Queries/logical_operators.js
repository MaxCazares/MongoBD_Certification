// DB used for the queries
// use sample_training

// Find all documents in the "routes" collection where the "airline.name" field is equal to "Southwest Airlines"
// and the "stops" field is greater than or equal to 1
db.routes.find({ 'airline.name': 'Southwest Airlines', stops: { $gte: 1 } });

db.routes.find({
	$or: [{ dst_airport: 'SEA' }, { src_airport: 'SEA' }],
});

db.routes.find({
	$and: [
		{ $or: [{ dst_airport: 'SEA' }, { src_airport: 'SEA' }] },
		{ $or: [{ 'airline.name': 'American Airlines' }, { airplane: 320 }] },
	],
});
