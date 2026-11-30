db.zips.aggregate([
	{
		$group: {
			_id: '$state',
			total_pop: { $sum: '$pop' },
		},
	},
	{
		$match: {
			total_pop: { $lt: 1000000 },
		},
	},
	{
		$out: 'small_states',
	},
]);

db.small_states.find();

// Practice using $out to create a new collection with the results of an aggregation pipeline. The example below filters sightings from the year 2022 and outputs them to a new collection called 'sightings_2022'.
db.sightings.findOne();
db.sightings.aggregate([
	{
		$match: {
			date: { $gte: new Date('2022-01-01'), $lt: new Date('2023-01-01') },
		},
	},
    {
        $out: 'sightings_2022',
    }
]);

db.sightings_2022.find()