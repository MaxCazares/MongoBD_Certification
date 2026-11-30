db.zips.aggregate([
	{
		$sort: { pop: -1 },
	},
	{
		$limit: 3,
	},
]);

db.sightings.aggregate([
    {
        $sort: { "location.coordinates.1": -1 },
    },
    {
        $limit: 4,
    }
])