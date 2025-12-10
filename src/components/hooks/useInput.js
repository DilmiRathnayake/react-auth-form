import { useState } from "react";

export function useInput(defaultValue, validationFn){
    const[enteredValue, setEnterteredValue] =useState(defaultValue);
    const [didEdit, setDidEdit]= useState(false);

    const valueIsValid = validationFn(enteredValue);

    
  function handleInputChange(event){
    setEnterteredValue(event.target.value);
    setDidEdit(false);
  }

  function handleInputBlur(){
    setDidEdit(true);
  }

  return {
    value:enteredValue,
    handleInputChange,
    handleInputBlur,
    hasError:didEdit && !valueIsValid
  };
}