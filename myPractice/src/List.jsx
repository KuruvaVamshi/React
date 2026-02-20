function List(){
    let arr=[5,7,12,29,30,43,46];
    return(
        <>
        {arr.map((e,ind)=>
        <h2 key={ind}> {e*5}</h2>
        )}
        </>
    )
}
export default List;
