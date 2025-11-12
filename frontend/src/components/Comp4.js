import {React, useContext} from 'react';
import "./Comp4.css";
import { ThemeContext } from '../ThemeContext';
import { PieChart, Pie, Cell, Tooltip , Legend, ResponsiveContainer } from 'recharts';
const piecolors = ['#1a80daff', '#d49a1cff', '#d34e0bff','#10a287' ];

function Comp4(props) {

  const {isDarkMode}= useContext(ThemeContext);
  return (
    <div className="allcomp4">
      <div className={`comp4first${isDarkMode?"dark":""}`}>
        <span className="spanfirst">Sales By Category</span>
        <div className="comp4pie">
         <ResponsiveContainer width="100%" height="100%">
         <PieChart >
            <Pie 
            data={props.categorySales}
            cx="50%"      
            cy="50%"   
            innerRadius={50}       
            outerRadius={80} 
           dataKey="value" 
           nameKey="name"
           label={false}
           stroke="none"
           labelLine={false}
           >
           
            {
              props.categorySales.map((item, index)=>(

              <Cell key={`cell-${index}`} fill={piecolors[index%piecolors.length]}></Cell>
              
              ))
            }
            </Pie>
            <Tooltip contentStyle={{backgroundColor: isDarkMode ? "black" : "#ffffff"}} itemStyle={ {color: isDarkMode ? "#ffff" : "black"}}/>
            <Legend wrapperStyle={{fontSize:'8px',}} />
          </PieChart></ResponsiveContainer> 
          
        </div>
      </div>


      <div className={`comp4second${isDarkMode?"dark":""}`}>
        <span className="spanofsecond">Sales By Sub-Category</span>
        <div className="comp4table">

       <table>
        <thead>
          <tr>
             <th> Sub-Category</th>
             <th> Sales in $</th>
          </tr>
        </thead>
        <tbody>

         
            {
              props.subCategorySales.map((item, i)=>(
              
                <tr key={i}>
                <td className="tdoftablename">{item.name}</td>
                <td className="tdoftablesales">${item.sales}</td>
              </tr>
              ))
            }
          

        </tbody>


       </table>
        </div>

      </div>
      <div className={`comp4first${isDarkMode?"dark":""}`}>
        <span className="spanfirst">Sales By Segment</span>

<div className="comp4pie">
         <ResponsiveContainer width="100%" height="100%">
         <PieChart >
            <Pie 
            data={props.segmentSales}
            cx="50%"      
            cy="50%"   
            innerRadius={50}       
            outerRadius={80} 
           dataKey="value" 
           nameKey="name"
           stroke="none"
           label={false}
           labelLine={false}
           >
           
            {
              props.segmentSales.map((item, index)=>(

              <Cell key={`cell-${index}`} fill={piecolors[index%piecolors.length]}></Cell>
              
              ))
            }
            </Pie>
            <Tooltip contentStyle={{backgroundColor: isDarkMode ? "black" : "#ffffff"}} itemStyle={ {color: isDarkMode ? "#ffff" : "black"}}/>
            <Legend wrapperStyle={{fontSize:'8px'}} />
          </PieChart></ResponsiveContainer> 
          
        </div>



      </div>
      
     </div>
  );
}

export default Comp4;
