import { useState  } from 'react';
import { useContext } from 'react'
import NoteContext from '../context/notes/NoteContext'

const AddNote = (props) => {
    const context = useContext(NoteContext);
    const {addNote} = context ;
    const [ note , setNote] = useState({title:"",description:"",tag:""}) 

    const handleClick = (e)=>{
      e.preventDefault();
      addNote(note.title,note.description,note.tag);
      props.showAlert("Added Successfully", "success");
      setNote({title:"", description:"", tag:""});
    }
    const onChange = (e)=>{
        e.preventDefault();
        setNote({...note, [e.target.name] : e.target.value})
    }
  return (
    <div>
      <div className="container my-3">
                <h2>Add Note:</h2>
                <form className='my-3'>
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">Note Title</label>
                        <input type="text" className="form-control" id="title" name='title'placeholder='Min 5 Char' value={note.title} onChange={onChange}/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="description" className="form-label">Note Description</label>
                        <textarea className="form-control" id="description" name='description' placeholder='Min 5 Char' rows="3" value={note.description} onChange={onChange}></textarea>
                    </div> 
                    <div className="mb-3">
                        <label htmlFor="tag" className="form-label">Tag</label>
                        <input type="text" className="form-control" id="tag" name='tag' placeholder='Required' value={note.tag} onChange={onChange}/>
                    </div>
                    <button type="submit" className="btn btn-primary" onClick={handleClick} disabled={note.title.length<5 || note.description.length<5 || note.tag.length===0}>Add Note</button>
                </form>
            </div>
    </div>
  )
}

export default AddNote
