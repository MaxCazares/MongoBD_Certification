db.zips.aggregate([
	{
		$project: {
			_id: 0,
			state: 1,
			zip: 1,
			population: '$pop',
		},
	},
]);

db.zips.aggregate([
	{
		$set: {
			pop_2022: { $round: { $multiply: [1.0031, '$pop'] } },
		},
	},
]);

db.zips.aggregate([
	{
		$count: 'total_zips',
	},
]);

// Practice

db.sightings.aggregate([
	{
		$project: {
			_id: 0,
			date: 1,
			species_common: 1,
		},
	},
]);

db.birds.aggregate([
	{
		$set: {
			class: 'bird',
		},
	},
]);

db.sightings.aggregate([
	{
		$match: {
			date: {
				$gt: ISODate('2022-01-01T00:00:00.000Z'),
				$lt: ISODate('2023-01-01T00:00:00.000Z'),
			},
			species_common: 'Eastern Bluebird',
		},
	},
	{
		$count: 'bluebird_sightings_2022',
	},
]);
