import React, { useEffect, useState, useContext} from 'react';
import axios from 'axios';
import './App.css'
import {BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';
import { PieChart, Pie, Cell, Legend} from 'recharts';
import Navbar from './components/navbar.js'
import Topbar from './components/topbar.js'
import MainContent from './components/maincontent.js'
import { ThemeContext } from './ThemeContext.js';





function App() {
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [dates, setDates] = useState([]);
  const [selectedFdate, setSelectedFdate] =useState(null);
  const [selectedTdate, setSelectedTdate] =useState(null);
  const [profit, setProfit] = useState(0);
  const [sales, setSales] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [citySales, setCitySales] = useState([]);
  const [productSales, setProductSales] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
  const [subCategorySales, setSubCategorySales] = useState([]);
  const [segmentSales, setSegmentSales] = useState([]);
  const {isDarkMode}= useContext(ThemeContext);




  useEffect(() => {
    axios.get('http://localhost:5000/api/states').then(res => {
      setStates(res.data);
      setSelectedState(res.data[0]);
    });
  }, []);

  useEffect(() => {
    if (selectedState) {
      axios.get(`http://localhost:5000/api/dates?state=${selectedState}`).then(res => 
      {
        const timestamps = res.data.map(dateStr => new Date(dateStr).getTime());
         setDates(res.data);
         setSelectedFdate(new Date(Math.min(...timestamps)).toISOString());
         setSelectedTdate(new Date(Math.max(...timestamps)).toISOString());

      });
      
  
    }
  }, [selectedState]);

  useEffect(() => {
    if (selectedState && selectedFdate && selectedTdate) {
      axios.get(`http://localhost:5000/api/profit?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setProfit(res.data.profit));
    
    axios.get('http://localhost:5000/api/sales', {
      params: {
        state: selectedState,
        fromdate: selectedFdate,
        todate: selectedTdate
      }
    }).then(res => setSales(res.data.sales))
      .catch(err => console.error('Error fetching sales:', err));
  

       
    axios.get('http://localhost:5000/api/quantity',{
      params: {
      state: selectedState,
      fromdate:selectedFdate,
      todate: selectedTdate
      }
      
    }).then(res => setQuantity(res.data.quantity));
  
   
    axios.get(`http://localhost:5000/api/discount?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setDiscount(res.data.discount));
  

    axios.get(`http://localhost:5000/api/sales-by-city?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setCitySales(res.data));
  
    
   
    axios.get(`http://localhost:5000/api/sales-by-product?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setProductSales(res.data));
  

  
    axios.get(`http://localhost:5000/api/sales-by-category?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setCategorySales(res.data));
  

    
    axios.get(`http://localhost:5000/api/sales-by-subcategory?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setSubCategorySales(res.data));
  

    axios.get(`http://localhost:5000/api/sales-by-segment?state=${selectedState}&fromdate=${selectedFdate}&todate=${selectedTdate}`)
      .then(res => setSegmentSales(res.data));
  


  }}, [selectedState, selectedFdate, selectedTdate]);

  


  return( 

    <>
    
    <Topbar></Topbar>
    <div className={`Appdiv${isDarkMode?"dark":""}`}>
      <Navbar></Navbar>
      <MainContent states={states} selectedState={selectedState} setSelectedState={setSelectedState}
      dates={dates} selectedFdate={selectedFdate} setSelectedFdate={setSelectedFdate} 
      selectedTdate={selectedTdate} setSelectedTdate={setSelectedTdate}
      sales={sales} quantity={quantity} discount={discount} profit={profit}
      citySales={citySales} productSales={productSales} categorySales={categorySales}
      subCategorySales={subCategorySales} segmentSales={segmentSales}
      >


      </MainContent>
    </div>
    
    </>

  
)
    
}

export default App;
