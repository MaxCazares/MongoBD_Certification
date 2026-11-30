// Static mapping for the plot and released title

db.movies.createSearchIndex('plotReleasedIndex', {
	mappings: {
		dynamic: false,
		fields: {
			plot: {
				type: 'string',
			},
			title: {
				type: 'string',
			},
		},
	},
});

// Dynamic mapping for the cast field

db.movies.createSearchIndex('movies_dynamic', { mappings: { dynamic: true } });

db.movies.aggregate([
	{
		$search: {
			index: 'movies_dynamic',
			text: { query: 'Al Pacino', path: 'cast' },
		},
	},
	{ $project: { title: 1, year: 1, plot: 1 } },
	{ $limit: 1 },
]);
