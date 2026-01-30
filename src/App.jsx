import React, { Component } from 'react'
import CourseCard from './CourseCard';
import './App.css';

export default class App extends Component {
  constructor(){
    super();
    this.state={courses:[
      {name:"Data Structure and Algorithms",duration:"40hrs",price:"Rs.100",img:"1.png"},
      {name:"Java Programming",duration:"30hrs",price:"Rs.80",img:"2.png"},
      {name:"React JS",duration:"40hrs",price:"Rs.120",img:"3.png"},
      {name:"Machine Learning",duration:"35hrs",price:"Rs.200",img:"4.png"},
    ]};
  }
  render() {
    const{courses}=this.state;
    return (
      <div>
        <div className='app'>
          <div className='header'>Course Catalog-2500032560-Ch.Gowri</div>
          <div className='section'>
            {courses.map((data)=>(
              <CourseCard data={data}/>
            ))}
          </div>
          <div className='footer'>Copyright@2026. All rights reserved. -Ch.Gowri - KLU </div>
        </div>
      </div>
    )
  }
}
