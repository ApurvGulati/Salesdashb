const express = require('express');
const cors = require('cors');
const fs = require('fs');


const app = express();
app.use(cors());
const salesData = JSON.parse(fs.readFileSync('Sales.json', 'utf8'));
app.get('/api/states', (req, res) => {
  const states = [...new Set(salesData.map(item => item.State))];
  res.json(states);
});
app.get('/api/dates', (req, res) => {
  const { state } = req.query;
  const filtered = salesData.filter(item => item.State === state);
   const uniqueDates = [
    ...new Set(filtered.map(item => new Date(item["Order Date"]).getTime()))
  ].map(timestamp => new Date(timestamp).toISOString());

  res.json(uniqueDates);
});
app.get('/api/profit',(req,res)=>{
  let { state, fromdate, todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });
  const from = new Date(fromdate);
  const to = new Date(todate);
  const filtered = salesData.filter(item =>
     item.State === state &&
     new Date(item["Order Date"]).getTime()>= from.getTime() &&
     new Date(item["Order Date"]).getTime()<= to.getTime()
     
    );
  const totalProfit = filtered.reduce((sum, item) => sum + Number(item.Profit || 0), 0);
  res.json({profit: totalProfit});

});

app.get('/api/sales', (req, res) => {
  try {
    let { state, fromdate, todate } = req.query;
    if (!state) return res.status(400).json({ error: 'State is required' });

    const from = new Date(fromdate);
    const to = new Date(todate);

    const filtered = salesData.filter(item =>
      item.State === state &&
      new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
    );

    const totalSales = filtered.reduce((sum, item) => sum + Number(item.Sales || 0), 0);
    console.log({
      state,
      from: from.toISOString(),
      to: to.toISOString(),
      firstDate: salesData[0]["Order Date"],
      filteredCount: filtered.length,
      sampleFiltered: filtered[0]
    });
    res.json({ sales: totalSales });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal server error' });
  }
});



app.get('/api/quantity', (req, res) => {
  let { state, fromdate, todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });
  const from= new Date(fromdate);
  const to= new Date(todate);
  const filtered = salesData.filter(item =>
     item.State === state &&
      new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
     );

  const totalQuantity = filtered.reduce((sum, item) => sum + Number(item.Quantity || 0), 0);
  res.json({ quantity: totalQuantity });
});

app.get('/api/discount', (req, res) => {
  let { state, fromdate, todate} = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });
  const from= new Date(fromdate);
  const to= new Date(todate);
  const filtered = salesData.filter(
    item => item.State === state&&
     new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
  );
  if (filtered.length === 0) return res.json({ discount: 0 });
  const totalDiscount = filtered.reduce((sum, item) => sum + Number(item.Discount || 0), 0);
  const avgDiscount = (totalDiscount / filtered.length) * 100;
  res.json({ discount: avgDiscount });
});

app.get('/api/sales-by-city', (req, res) => {
  let { state, fromdate, todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });


  const from= new Date(fromdate);
  const to= new Date(todate);

  const filtered = salesData.filter(
    item => item.State === state&&
    new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()


  );
  const citySales = {};
  filtered.forEach(item => {
    if (!citySales[item.City]) {
      citySales[item.City] = 0;
    }
    citySales[item.City] += Math.round(Number(item.Sales || 0));
  });


  const result = Object.entries(citySales).map(([city, sales]) => ({
    city,
    sales,
  }));

  res.json(result);
});

app.get('/api/sales-by-product', (req, res) => {
  let { state, fromdate, todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });
  const from = new Date(fromdate);
  const to = new Date(todate);

  

  const filtered = salesData.filter(
    item => item.State === state&&
    new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
  
  );

  
  const productSales = {};
  filtered.forEach(item => {
    if (!productSales[item["Product Name"]]) {
      productSales[item["Product Name"]] = 0;
    }
    productSales[item["Product Name"]] += Math.round(Number(item.Sales || 0));
  });

   const result = Object.entries(productSales).map(([product, sales]) => ({
    product,
    sales,
  }));

  res.json(result);
});

app.get('/api/sales-by-category', (req, res) => {
  let { state, fromdate, todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });
  const from = new Date(fromdate);
  const to = new Date(todate);

  const filtered = salesData.filter(
    item => item.State === state&&
    new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
   );

  
  const categorySales = {};
  filtered.forEach(item => {
    if (!categorySales[item.Category]) {
      categorySales[item.Category] = 0;
    }
    categorySales[item.Category] += Math.round(Number(item.Sales || 0));
  });

  const result = Object.entries(categorySales).map(([category, sales]) => ({
    name: category,
    value: sales,
  }));

  res.json(result);
});

app.get('/api/sales-by-subcategory', (req, res) => {
  let { state, fromdate ,todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });

  from= new Date(fromdate);
  to= new Date(todate);


  const filtered = salesData.filter(
    item => item.State === state&&
    new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
    
  );

  const subCatSales = {};
  filtered.forEach(item => {
    if (!subCatSales[item["Sub-Category"]]) {
      subCatSales[item["Sub-Category"]] = 0;
    }
    subCatSales[item["Sub-Category"]] += Math.round(Number(item.Sales || 0));
  });

 const result = Object.entries(subCatSales).map(([name, sales]) => ({
    name,
    sales,
  }));

  res.json(result);
});

app.get('/api/sales-by-segment', (req, res) => {
  let { state, fromdate, todate } = req.query;
  if (!state) return res.status(400).json({ error: 'State is required' });

  const from= new Date(fromdate);
  const to=new Date(todate);


  const filtered = salesData.filter(
    item => item.State === state&&
    new Date(item["Order Date"]).getTime() >= from.getTime() &&
      new Date(item["Order Date"]).getTime() <= to.getTime()
  
  
  );

  
  const segmentSales = {};
  filtered.forEach(item => {
    if (!segmentSales[item.Segment]) {
      segmentSales[item.Segment] = 0;
    }
    segmentSales[item.Segment] += Math.round(Number(item.Sales || 0));
  });

  const result = Object.entries(segmentSales).map(([name, sales]) => ({
    name: name,
    value: sales,
  }));

  res.json(result);
});


app.listen(5000, () => console.log('API server running on port 5000'));
