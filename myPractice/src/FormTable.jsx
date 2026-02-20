import { useState } from "react";

function Student() {
    var [sname, setSName] = useState("");
    var [smarks, setSMarks] = useState();
    var [scity, setSCity] = useState("");

    var [students, setStudent] = useState([]);

    var addStudent = (e) => {
        e.preventDefault();
        const newStudent = {
            sname, smarks, scity
        }
        setSName("")
        setSMarks("")
        setSCity("")
        setStudent([...students, newStudent]);
    }


    return (
        <>
            <div className="row">
                <div className="col-md-4">
                    <form action="" onSubmit={addStudent}>

                        <div className="form-group">
                            <label htmlFor="" className="form-label">Student Name</label>
                            <input type="text" name="" id="" value={sname} onChange={(e) => setSName(e.target.value)} required className="form-control" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Student Marks</label>
                            <input type="text" name="" id="" value={smarks} onChange={(e) => setSMarks(e.target.value)} required className="form-control" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">Student city</label>
                            <input type="text" name="" id="" value={scity} onChange={(e) => setSCity(e.target.value)} required className="form-control" />
                        </div>
                        <div className="form-group">
                            <button className="btn btn-success">Register Student</button>
                        </div>


                    </form>
                </div>

                <div className="col-md-6">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Student City</th>
                                <th>Student Marks</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                students?.map((s, ind) => (
                                    <tr key={ind}>
                                        <td>{s.sname}</td>
                                        <td>{s.scity}</td>
                                        <td>{s.smarks}</td>

                                    </tr>

                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>

        </>
    )
}
export default Student;