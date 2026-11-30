// This script updates multiple documents in the "books" collection. 
// It targets all books that were published before January 1, 2019, 
// and sets their status to "LEGACY".
db.books.updateMany(
	{ publishedDate: { $lt: new Date('2019-01-01') } },
	{ $set: { status: 'LEGACY' } },
);
