import React, { useContext } from 'react';
import Comp1 from './Comp1';
import Comp2 from './Comp2';
import Comp3 from './Comp3';
import Comp4 from './Comp4';
import './maincontent.css';
import { ThemeContext } from '../ThemeContext';

function MainContent(props) {


 const { isDarkMode,menuoff } = useContext(ThemeContext);
  return (
    <div className={`allcomp${isDarkMode?"dark":""}${menuoff?"menuoff":""}`}>
    <Comp1 states={props.states} selectedState={props.selectedState} setSelectedState={props.setSelectedState}
       dates={props.dates} selectedFdate={props.selectedFdate} setSelectedFdate={props.setSelectedFdate} 
      selectedTdate={props.selectedTdate} setSelectedTdate={props.setSelectedTdate} >
    </Comp1>
    <Comp2 sales={props.sales} quantity={props.quantity} discount={props.discount} profit={props.profit}></Comp2>
    <Comp3 citySales={props.citySales} productSales={props.productSales}></Comp3>
    <Comp4 categorySales={props.categorySales} subCategorySales={props.subCategorySales}
    segmentSales={props.segmentSales}
    
    ></Comp4>
    
    </div>
  );
}

export default MainContent;
