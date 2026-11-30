# $search operators: text, equals, near and range

## Use the text Operator

The text operator performs a full-text search of data in our search index. In the following example, plotReleasedIndex is used with the text operator to search for documents that contain the word “nature” in the plot field.

```
db.movies.aggregate([
    {
        "$search": {
            "index": "plotReleasedIndex",
            "text": {
                "query": "nature",
                "path": "plot"
            }
        }
    },
    { "$project": {"_id": 0, "title": 1, "plot": 1 }}
])
```

## Use the equals Operator

The equals operator returns documents with a field that matches a specified value. In the following example, plotReleasedIndex is used with the equals operator to search for movies that were released on March 31st, 1999.

```
db.movies.aggregate([
   {
      "$search": {
        "index": "plotReleasedIndex",
        "equals": {
            "path": "released",
            "value": ISODate("1999-03-31T00:00:00.000Z")
        }
    }
   },
   { "$project": {"_id": 0, "title": 1, "released": 1 }}
])
```

## Use the near Operator

The near operator performs a search for dates, numbers, or geographic locations nearest to a given value or point. In the following example, the near operator is used with plotReleasedIndex to search for movies released around May 17, 1999.

```
db.movies.aggregate([
   {
      "$search": {
        "index": "plotReleasedIndex",
        "near": {
            "path": "released",
            "origin": ISODate("1999-05-17T00:00:00.000+00:00"),
            "pivot": 2629746000
            }
        }
   },
{ "$project": { "_id": 0, "title": 1, "released": 1, "score": { "$meta": "searchScore" }}}
])
```

## Use the range Operator

The range operator performs a search based on a range of numbers or dates. The following example uses the range operator to return all documents with movies released between January 1st, 1994 and January 1st, 1999.

```
db.movies.aggregate([
  {
    "$search": {
    "index": "plotReleasedIndex",
    "range": {
        "path": "released",
        "gt": ISODate("1994-01-01T00:00:00.000Z"),
        "lt": ISODate("1999-01-01T00:00:00.000Z")
        }
    }
  },
  { "$project": { "_id": 0, "title": 1, "released": 1 }}
])
```