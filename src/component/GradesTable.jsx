import React from "react";
import App from "../App";
import StudentsTable from "./StudentsTable";




class GradesTable extends React.Component {

    render() {
        return (<table className="table table-danger">
            <thead>
                <tr>

                    <td>Subject</td>
                    <td>Rate</td>
                    <td></td>

                </tr>
                {this.props.pet.map((elm, tk) => {
                    return (<tr key={tk}>

                        <td>{elm.subject}</td>
                        <td>{elm.grade}</td>
                        <td><button className="btn btn-warning" onClick={() => { this.props.changeRate(elm) }}>+</button>
                            <button className="btn btn-danger" onClick={() => { this.props.miniRate(elm) }}>-</button></td>

                    </tr>)
                })}


            </thead>
        </table>)
    }
}
export default GradesTable