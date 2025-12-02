import { useState, useEffect } from "react";
import "./ColorPicker.css";

function ColorPicker() {
    const [color, setColor] = useState("red");
  
    useEffect(() => {
      console.log('color:', color);
    }, [color]);

    return (
    <div className='color-picker'>
        <div className='color-picker__block' style={{ 
            backgroundColor: color }}></div>

        <div className='color-picker__buttons'>
        <button className="color-picker__btn red"onClick=
            {() => setColor("red")}> Red </button>
        <button className="color-picker__btn green"onClick=
            {() => setColor("green")}> Green </button>
        <button className="color-picker__btn blue" onClick=
            {() => setColor("blue")}> Blue </button>
        </div>
    </div>
  );
}

export default ColorPicker;