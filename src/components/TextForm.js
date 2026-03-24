import React,{useState} from 'react'


export default function TextForm(props) {
  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to uppercase!","success");
  }
  
  const handlelowClick = () => {
    setText(text.toLowerCase());
  }

  const handleclear = () => {
    setText("");
  }
  
  const handleOnChange = (event) => {
    setText(event.target.value);
  }

  const handleCopy = () => {
    let text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
  }

  const handleExtraSpace = () => {
    let newText = text.split(/[ ]+/)
    setText(newText.join(" "));
  }

    const[text , setText ] = useState("")
  return (
 <div>
    <>
     
     <div className="mb-3" style={{color:props.mode==='light'?'black':'white'}}>
       <h2>{props.heading}</h2>
     <textarea autoFocus className="form-control"  value={text}  onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white',color: props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
     <button className="btn btn-primary my-2 mx-1" onClick = {handleUpClick}> Convert to Uppercase</button>
     <button className="btn btn-primary mx-1" onClick = {handlelowClick}> Convert to Lowercase</button>
     <button className="btn btn-primary mx-1" onClick = {handleclear}> Clear</button>
     <button className="btn btn-primary mx-1" onClick = {handleCopy}> Copy Text</button>
      <button className="btn btn-primary mx-1" onClick = {handleExtraSpace}> Remove Extra Spaces</button>
     
     </div>
     <div className="container" style={{color:props.mode==='dark'?'white':'black'}} >
      <h3>Text Summary</h3>
      <p><b>{text.split(" ").length} </b>Words and <b>{text.length}</b>  characters</p>
      <h3>Preview</h3>
      <p>{text}</p>
     </div>
     </>
</div>
  )
}
