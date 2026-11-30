//use sample_analytics

// Find all documents with InvestmentStock in products array
db.accounts.find({"products": "InvestmentStock"})

// Find all documents that contain the specified subdocument
db.accounts.find({
  products: {
    $elemMatch: {$eq: "InvestmentStock"}
  }
})
