import './TextInput.css';

function TextInput({label, name, type = 'text', value, onChange, placeholder}) {
    return (
        <div className="input-group">
            <label htmlFor={name} className="input=label"> {label} </label>
            <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="input-field"
            />

             </div>
    );

}

export default TextInput;

