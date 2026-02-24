export default function Form() {
    return (
        <div className="container justify-content-center row mt-5">
            <form className="col-3">
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" className="form-control mb-3" />  
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" className="form-control mb-3" />  
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}