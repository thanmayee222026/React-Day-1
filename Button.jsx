import React from 'react'

function Click(){
    function handleClick(){
        alert("Form Submitted")
        console.log("Submitted Successfully")
    }
    return <button onClick={handleClick}>Submit</button>
}

export default Click;