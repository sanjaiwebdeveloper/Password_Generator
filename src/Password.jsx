import {useState} from 'react'

const Password = () => {
    const[length,setLength] = useState(8);
    const [includeUppercase,setIncludeUppercase] = useState(true);
    const [icludeLowercase,setInclueLowercase] = useState(true);
    const[includeNumbers,setIncludeNumbers] = useState(true);
    const [includeSymbols,setIncludeSymbols] = useState(true);
    const [password,setPassword] = useState("");

    const generatePassword = () =>{
        let charset = "";
        if(includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (includeUppercase) charset += "abcdefghijklmnopqrstuvwxyz";
        if (includeNumbers) charset += "0123456789";
        if(includeSymbols) charset += "!@#$%^78()_=-=";

        let generatedPassword = "";
        for(let i =0;i<length;i++){
            const randomIndex=Math.floor(Math.random()*charset.length);
            generatedPassword += charset[randomIndex]
        }
        setPassword(generatedPassword);

    };
    const copyClipboard = () =>{
          navigator.clipboard.writeText(password);

          alert("Password Copied")
    }
  return (
    <>
    <div className="password-generator">
        <h2>Strong Password Generator</h2>
        <div className="input-group">
            <label htmlFor="number">Password Length:</label>
             <input type="number" id='number' value={length} 
             onChange={(e)=> setLength (parseInt(e.target.value))} />
        </div>
        <div className="checkbox-group">
            <input type="checkbox" id='upper' checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}/>
            <label htmlFor="upper"> Include Uppercase</label>
        </div>
        <div className="checkbox-group">
            <input type="checkbox" id='lower' checked={includeUppercase}
                        onChange={(e) => setIncludeLowercase(e.target.checked)}/>
            <label htmlFor="lower"> Include Lowercase</label>
        </div>
        <div className="checkbox-group">
            <input type="checkbox" id='number' checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}/>
            <label htmlFor="number"> Include Numbers</label>
        </div>
        <div className="checkbox-group">
            <input type="checkbox" id='symbol' checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}/>
            <label htmlFor="symbol"> Include Symbol</label>
        </div>
        <button className="gbtn" onClick={generatePassword}>
            Generate Password
        </button>
        <div className="generate-password">
<input type="text" readOnly value={password}/>
<button className='copy-btn' onClick={copyClipboard}>
    Copy
</button>
        </div>
    </div>
    </>
  )
}

export default Password