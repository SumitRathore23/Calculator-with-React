import Display from './components/Display.jsx'
import ButtonsContainer from './components/ButtonsContainer.jsx'
import style from './App.module.css'
import { useState } from 'react'


function App() {

  const [displayValue, setDisplayValue] = useState("");
  const onButtonClick = (buttonName) => {
    if(buttonName === 'C') {
      setDisplayValue("");
    }
    else if(buttonName === '='){
      const result = eval(displayValue);
      setDisplayValue(result.toString());
    }
    else {
      setDisplayValue(displayValue + buttonName);
    }
  }

  

  return (
    <center className={style.calculator}>
      <Display calValue={displayValue} />
      <ButtonsContainer onButtonClick = {onButtonClick}></ButtonsContainer>
    </center>
  )
}

export default App
