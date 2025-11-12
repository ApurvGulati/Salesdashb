import {React, useContext} from 'react';
import './Comp1.css';
import { ThemeContext } from '../ThemeContext';

function Comp1(props) {

  const { isDarkMode } = useContext(ThemeContext);
  return (
  
    <>
    <div className={`covercomp1${isDarkMode?"dark":""}`}>
    <span>Sales Overview</span>
    <div className="allselects">
      <div>
      <div className="selectgroup">
      <label>Select a state</label>  
      <select className="stateselect" value={props.selectedState} onChange={(e)=>props.setSelectedState(e.target.value)}>
        {props.states.map((item, i)=>(

          <option key={i} value={item}>{item}</option>


        ))
        }
       </select>
       </div>
      </div>

      <div>
        <div className="selectgroup">
          <label>Select From date </label>  
      <select value={props.selectedFdate} onChange={(e)=>{props.setSelectedFdate(e.target.value)}}>
       { props.dates.map((item, i)=>(
         <option key={i} value={item}>{new Date(item).toLocaleDateString('en-US',{year: 'numeric',month:'short',day:'numeric'})}</option>
        ))}
      </select>
        </div>
      </div>

      <div>
        <div className="selectgroup">
          <label>Select To date </label>  
      <select value={props.selectedTdate} onChange={(e)=>{props.setSelectedTdate(e.target.value)}}>
       { props.dates.map((item, i)=>(
         <option key={i} value={item}>{new Date(item).toLocaleDateString('en-US',{year: 'numeric',month:'short',day:'numeric'})}</option>
        ))}
      </select>
        </div>
      </div>




      </div>
      </div>
    </>
  );
}

export default Comp1;
