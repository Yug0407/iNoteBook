import { useContext } from 'react'
import NoteContext from '../context/notes/NoteContext'

const Noteitem = (props) => {
  const {notes , updateNote} = props;
  const context = useContext(NoteContext);
  const { deleteNote} = context ;
  return (
    <div className='col-md-4'>
      <div className="card my-3">
        <div className="card-body">
          <div className="d-flex align-items-center">
            <h5 className="card-title">{notes.title}</h5>
            <i 
              className="fa-solid fa-file-pen mx-2" 
              onClick={() => { updateNote(notes) }}
              style={{cursor: 'pointer'}}
            ></i>
            <i 
              className="fa-solid fa-trash mx-2" 
              onClick={() => { deleteNote(notes._id) ; props.showAlert("Deleted Successfully", "success") }}
              style={{cursor: 'pointer'}}
            ></i>
          </div>
          <p className="card-text">{notes.description}</p>
          <span className="badge bg-secondary">{notes.tag}</span>
        </div>
      </div>
    </div>

  )
}

export default Noteitem
