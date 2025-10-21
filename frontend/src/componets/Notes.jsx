import { useRef ,useState ,useEffect ,useContext} from 'react';
import NoteContext from "../context/notes/NoteContext.js"
import Noteitem from './Noteitem.jsx';


const Notes = (props) => {
    const context = useContext(NoteContext);
    const {notes , getNote, editNote} = context ;

    useEffect(() => {
      getNote();
    }, [])

    const [ note , setNote] = useState({etitle:"",edescription:"",etag:""}) 
    const [currentNoteId , setCurrentNoteId] = useState("");
    const ref = useRef(null)
    const refClose = useRef(null)



    const updateNote = (currentNote) => {
        ref.current.click();
        // Ensure all values are strings, never undefined
        setNote({
            etitle: String(currentNote.title || ""),
            edescription: String(currentNote.description || ""), 
            etag: String(currentNote.tag || "")
        });
        setCurrentNoteId(String(currentNote._id || ""));
    }

   const handleClick = (e) => {
        e.preventDefault();
        
        if (!currentNoteId) {
            console.error("No note ID selected for editing");
            props.showAlert("No note ID selected for editing", "danger");
            return;
        }
        
        console.log("Updating the Note", note, "with ID:", currentNoteId);
        props.showAlert("Updated Successfully", "success");
        editNote(currentNoteId, note.etitle, note.edescription, note.etag);
        
        // Reset with guaranteed string values
        setNote({ etitle: "", edescription: "", etag: "" });
        setCurrentNoteId("");
        refClose.current.click();
    }

    const onChange = (e) => {
        const { name, value } = e.target;
        setNote(prevNote => ({
            ...prevNote,
            [name]: String(value || "") // Always ensure string
        }));
    }
  return (
    <div>
      <button type="button"ref={ref} className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Launch demo modal
      </button>
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Node</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form className='my-3'>
                    <div className="mb-3">
                        <label htmlFor="etitle" className="form-label">Note Title</label>
                        <input type="text" className="form-control" id="etitle" name='etitle' value={note.etitle} onChange={onChange}/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="edescription" className="form-label">Note Description</label>
                        <textarea className="form-control" id="edescription" name='edescription' rows="3" value={note.edescription} onChange={onChange}></textarea>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="etag" className="form-label">Tag</label>
                        <input type="text" className="form-control" id="etag" name='etag' value={note.etag} onChange={onChange}/>
                    </div>
                </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" ref={refClose }>Close</button>
              <button type="button" className="btn btn-primary" onClick={handleClick} disabled={!currentNoteId || note.etitle.length<5 || note.edescription.length<5}>Update Note</button>
            </div>
          </div>
        </div>
      </div>
      <div className=" container row my-3">
        {notes.map((notes,index)=>{
          return <Noteitem key = {notes._id} updateNote={updateNote} notes={notes} showAlert={props.showAlert}/>
        })}
      </div>
    </div>
  )
}

export default Notes;
