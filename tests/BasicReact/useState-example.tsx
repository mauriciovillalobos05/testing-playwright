import React from 'react';

function formComponent(){
    const [firstName, setFirstName] = React.useState<string>("");
    const [lastName, setLastName] = React.useState<string>("");
    const [formSubmitted, setFormSubmitted] = React.useState<boolean>(false);

    const handleSubmit = (e: any)=>{
        e.preventDefault();
        setFormSubmitted(true);
        console.log("form submitted", {firstName, lastName});
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="firstName">First Name:</label>
                    <input 
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="lastName">Last Name:</label>
                    <input 
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={lastName}
                    onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>
                {
                    formSubmitted && (
                        <div>
                            <h2>
                                Form submitted states:
                            </h2>
                            <p>
                                first name: {firstName}
                            </p>
                            <p>
                                last name: {lastName}
                            </p>
                        </div>
                    )
                }
            </form>
        </div>
    )
}