import React from "react";
import App from "../App";
import PropsType from 'prop-types'
import GradesTable from "./GradesTable";


class StudentsTable extends React.Component {

   render() {
      return (<table className="table table-warning">
         <thead>
            <tr>
               <th>Name</th>
               <th>Surname</th>
               <th>Marks</th>
            </tr>
         </thead>
         <tbody>
            {this.props.eley.map((elm, ine) => {
               return (<tr key={ine}>
                  <td>{elm.name}</td>
                  <td>{elm.surname}</td>

                  <td><GradesTable pet={elm.grades} elt={this.props.elt} changeRate={this.props.changeRate} miniRate={this.props.miniRate} /></td>

               </tr>)
            })}

         </tbody>

      </table>
      )

   }
}

export default StudentsTable