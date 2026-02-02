import './App.css'

function App() {
  let student_name: string = "Mara Syldeni M. Gadgad";
  let course: string = "BSIT";
  let enrollment_status: boolean = true;
  let list_of_subjects: string[] = ["APTECH", "DBMWEB", "ARTAPP", "ITETHC", "NSTPRO", "PROGIT", "NETCOM", "PATHFT"];
  return (
    <>
      <h1>{student_name}</h1>
      <h3>{course}</h3>
      <p>{enrollment_status ? "Student is enrolled" : "Student is not enrolled"}</p>
      <h2>Subjects: </h2>
      <ul>
        {list_of_subjects.map ((list_of_subjects) => (<li>{list_of_subjects}</li>))}
      </ul>
    </>
  )
}

export default App
