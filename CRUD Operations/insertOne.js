db.grades.insertOne({
	student_id: 654321,
	products: [
		{
			type: 'exam',
			score: 90,
		},
		{
			type: 'homework',
			score: 59,
		},
		{
			type: 'quiz',
			score: 75,
		},
		{
			type: 'homework',
			score: 88,
		},
	],
	class_id: 550,
});
