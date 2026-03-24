import React from 'react'

export default function Alert(props) {
   
    // const capitalize = (word) =>{
    //     const lower = word.toLowerCase();
    //     return lower.charAt(0).uppercase + lower.slice(1);
    // }

    if(!props.alert) return null;
  return (
      <div className={`alert alert-${props.alert.type} alert-dismissible fade show`}role="alert">
         <strong>{props.alert.type}:</strong> {props.alert.msg}
      </div> 
  )
}
