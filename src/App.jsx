import React from 'react';
import './App.css';
import PropsType from 'prop-types';
import StudentsTable from './component/StudentsTable';

class App extends React.Component {
  state = {
    groups: [
      {
        grop_name: 'A1',
        students: [
          {
            name: 'Ani',
            surname: 'Sargsyan',
            grades: [
              { subject: 'Angular', grade: 10 },
              { subject: 'React', grade: 8 },

            ]
          },
          {
            name: 'Davit',
            surname: 'Davtyan',
            grades: [
              { subject: 'Angular', grade: 5 },
              { subject: 'React', grade: 2 },

            ]
          }
        ]
      },
      {
        grop_name: 'B1',
        students: [
          {
            name: 'Lianna',
            surname: 'Tadevosyan',
            grades: [
              { subject: 'Node', grade: 5 },
              { subject: 'React', grade: 10 },

            ]
          },
          {
            name: 'Galust',
            surname: 'Sahakyan',
            grades: [
              { subject: 'Node', grade: 2 },
              { subject: 'React', grade: 3 },

            ]
          }
        ]
      },
    ]
  }
  changeRate(param) {
    if (param.grade < 10) {
      param.grade = param.grade + 1
    }
    this.setState({})
  }
  miniRate(pers) {
    if (pers.grade > 1) {
      pers.grade = pers.grade - 1
    }
    this.setState({})
  }
  render() {
    return (<div>
      <table className='table table-dark'>
        <thead>
          <tr>
            <th>Group</th>
            <th>Students</th>
          </tr>

        </thead>
        <tbody>
          {this.state.groups.map((elm, ind) => {
            return (<tr key={ind}>
              <td>{elm.grop_name}</td>
              <td><StudentsTable eley={elm.students} elt={this} changeRate={this.changeRate.bind(this)} miniRate={this.miniRate.bind(this)} /></td>
            </tr>
            )
          })
          }
        </tbody>

      </table>
    </div>)
  }
}
export default App;
