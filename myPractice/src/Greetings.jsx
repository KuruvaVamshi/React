import Hello from "./Hello";

function Greetings(props) {
    return (
        <>
            <Hello course={props.course  }  fee={props.fee } />

        </>
    )

}
export default Greetings;