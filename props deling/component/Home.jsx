function Home({sdetail}){
  let {id,name,phno,address}=sdetail
  return(<>
  <h1>hy i am {name} </h1>
  <h1>hy i am {id} </h1>
  <h1>hy i am {phno} </h1>
  <h1>hy i am {address} </h1>
  
  </>)
}export default Home;




// function Child({ studentData: { name, age, course } }) {
//   return (
//     <div>
//       <h3>Name: {name}</h3>
//       <h3>Age: {age}</h3>
//       <h3>Course: {course}</h3>
//     </div>
//   );
// }


// function Child({ studentData }) {
//   const { name, age, course } = studentData;

//   return (
//     <div>
//       <h3>Name: {name}</h3>
//       <h3>Age: {age}</h3>
//       <h3>Course: {course}</h3>
//     </div>
//   );
// }

// export default Child;
