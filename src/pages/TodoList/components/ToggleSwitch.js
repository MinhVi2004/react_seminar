import React, {useState} from 'react'
import {Switch} from 'antd'

export const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(true);

  const handleChange = (checked) => {
    setIsOn(checked);
    console.log(`Switch is ${checked ? 'on' : 'off'}`);
    const root = document.documentElement;
    const currentColor = getComputedStyle(root).getPropertyValue('--light'); 
    const blueColor = getComputedStyle(root).getPropertyValue('--blue-light');
    const newColor = currentColor === blueColor ? 'pink' : 'blue';
    root.style.setProperty('--light', `var(--${newColor}-light)`);
    root.style.setProperty('--medium', `var(--${newColor}-medium)`);
    root.style.setProperty('--dark', `var(--${newColor}-dark)`);

  };

  return (
    <div>
      <Switch checked={isOn} onChange={handleChange} 
        className="custom-switch"
        checkedChildren= "Blue"
        unCheckedChildren = "Pink"
      />
    </div>
  );

}