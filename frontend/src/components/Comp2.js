import {React, useContext} from 'react';
import './Comp2.css';
import  pesa from '../Images/pesa.png';
import quantityicon from '../Images/quantityicon.png';
import discounticon from '../Images/discounticon.png';
import profiticon from '../Images/profiticon.svg';
import { ThemeContext } from '../ThemeContext';

function Comp2(props) {

  const { isDarkMode } = useContext(ThemeContext);
  return (
    <div className="allcomp2">


      <div className={`salesdiv${isDarkMode?"dark":""}`}>
        <div>
          <img className="rupeeicon" src={pesa} alt="rupee icon"></img>
        </div>
        <div className="salesnumber">
          <span>Total Sales</span>
          <div>${Math.round(props.sales).toLocaleString()}</div>
        </div>
      </div>

      <div className={`quantitydiv${isDarkMode?"dark":""}`} >
        <div>
          <img className="quanicon" src={quantityicon} alt="quantity icon"></img>
        </div>
        <div className="quantitynumber">
          <span>Quantity Sold</span>
          <div>{props.quantity.toLocaleString()}</div>
       </div>
       </div>





      <div className={`discountdiv${isDarkMode?"dark":""}`}>
        <div>
          <img className="discounticon" src={discounticon} alt="discount icon"></img>
        </div>
        <div className="discountnumber">
          <span>Discount%</span>
          <div>{props.discount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</div>
       </div>
      </div>


      <div className={`profitdiv${isDarkMode?"dark":""}`}>
        <div>
          <img className="profiticon" src={profiticon} alt="profit icon"></img>
        </div>
        <div className="profitnumber">
          <span>Profit</span>
          <div>${props.profit.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
       </div>
      </div>
      


     </div>
     
    
  );
}

export default Comp2;
