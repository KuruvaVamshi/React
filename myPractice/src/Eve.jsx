function Eve(){
    function respondClick(){
        alert("Welcome to react")
    }


    return(<>
         <h1> Event Handling in React </h1>
        <button onClick={respondClick}> Click Me</button>
        <button onClick={()=>alert("Second button Clicked")}>second btn</button>

    </>
   
    )

}
export default Eve;