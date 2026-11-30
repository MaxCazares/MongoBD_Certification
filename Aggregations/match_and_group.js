// The following aggregation pipeline finds the documents with a field named "state"
// that matches a value "CA" and then groups those documents by the group key "$city"
// and shows the total number of zip codes in the state of California.

db.zips.aggregate([
	{
		$match: { state: 'CA' },
	},
	{
		$group: {
			_id: '$city',
			totalZips: { $count: {} },
		},
	},
]);

db.sightings.aggregate([
	{
		$match: { species_common: 'Eastern Bluebird' },
	},
	{
		$group: {
			_id: '$location.coordinates',
			number_of_sightings: { $count: {} },
		},
	},
]);
