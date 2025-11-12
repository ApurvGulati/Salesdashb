import {React, useContext} from 'react';
import './Comp3.css';
import{BarChart,Bar, XAxis,YAxis,Tooltip,CartesianGrid,Legend,ResponsiveContainer, LabelList} from "recharts";
import { ThemeContext } from '../ThemeContext';

function Comp3(props) {

    const maxSales = Math.max(...props.citySales.map(item => item.sales), 0);
    const dataWithRemaining = props.citySales.map(item => ({
    city: item.city,
    sales: item.sales,
    remaining: maxSales - item.sales,
  }));

  const {isDarkMode}= useContext(ThemeContext);


  return (
    <div className="allcomp3">

      <div className={`comp3firstdiv${isDarkMode?"dark":""}`}>
<span>Sales By city</span>
      <div className="comp3barchart">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
    data={dataWithRemaining}
    layout="vertical"
    margin={{ top: 8, right: 20, left: 8, bottom: 8 }}
    stackOffset="none"
  >
    
    <XAxis type="number" axisLine={false} tickLine={false} tick={{fontSize:10, fill:isDarkMode?"#ffff":"black"}} />
    <YAxis type="category" dataKey="city" width={100} tick={{fontSize:10, fontWeight:400, fill:isDarkMode?"#ffff":"black"}} axisLine={false} tickLine={false} />
    <Tooltip contentStyle={{ backgroundColor: isDarkMode ? "black" : "#ffffff", color: isDarkMode ? "#ffffff" : "black", }} />
    <Bar dataKey="sales"  stackId="a" fill="rgb(155, 225, 237)"/>
    <Bar dataKey="remaining"  stackId="a" fill="#d3f1f5ff"></Bar>
     
        </BarChart>
       </ResponsiveContainer>
      </div>
      </div>



     <div className={`comp3seconddiv${isDarkMode?"dark":""}`}>
<span>Sales By Products</span>
      <div className="comp3table">
        
         <table>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Sales</th>
            </tr>
          </thead>
          <tbody>
            {
              props.productSales.map(item=>
              (
                <tr key={item.product}>
                   <td className="productcolumn">{item.product}</td>
                   <td className="salescolumn">${item.sales}</td>

                </tr>
                
              
              ))
            }



          </tbody>

         </table>
      </div>

     </div>
      
     </div>
  );
}

export default Comp3;
