import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../state/store";
import { formUpdate } from "../state/counter/formDataSlice";
import { useState } from "react";

const Form = () => {

    const formData = useSelector((state: RootState) => state.formData);
    const dispatch = useDispatch<AppDispatch>();

    const [localForm, setLocalForm] = useState<FormStructure>({ name: "", email: "", message: "" });

    const handleChange = (e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setLocalForm({
            ...localForm,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(formUpdate(localForm));
        setLocalForm({ name: "", email: "", message: "" });
    }

    return (
    <div className="formBox">
        <h2>Form</h2>
        <p>Name: {formData.data.name}
        <br />E_Mail: {formData.data.email}
        <br />Message: {formData.data.message}</p>
        <div>
            <form>
                <input type="text" name="name" placeholder="Name" value={localForm.name} onChange={handleChange}></input>
                <input type="email" name="email" placeholder="Email" value={localForm.email} onChange={handleChange}></input>
                <textarea name="message" placeholder="Write Message Here" value={localForm.message} onChange={handleChange}></textarea>
            </form>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    </div>);
};

export default Form