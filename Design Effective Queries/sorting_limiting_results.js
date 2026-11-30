//use sample_training

// Find music companies' names sorted upwardly
db.companies.find({category_code: "music"}, {name: 1}).sort({name:1})

// Find top 3 music companies with more employees
db.companies.find({category_code: "music"}, {name: 1, number_of_employees: 1}).sort({number_of_employees: -1}).limit(3)
