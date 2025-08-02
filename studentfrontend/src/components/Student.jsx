import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';


export default function Student() {
    const paperStyle = { padding: '20px', width: 600, margin: "20px auto" };
    const [name, setName] = React.useState('');
    const [student, setStudent] = React.useState([]);
    const [address, setAddress] = React.useState('');
    const handleClick = (e) => {
        e.preventDefault();
        // You can handle the form submission here      
        const studentData = { name, address };
        console.log(studentData);
        fetch("http://localhost:8080/student/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        })
            .then(() => {
                console.log("new Student added Successfully:");
            })
            .catch((error) => {
                console.error("Error:", error);
            })
    }

    React.useEffect(() => {
        fetch("http://localhost:8080/student/getAll")
            .then(response => response.json())
            .then(result => {
                setStudent(result);
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    }, []);

    return (

        <container>
            <Paper elevation={3} style={paperStyle}>
                <h1 style={{ textAlign: "center", color: "blue" }}><u>Add Student</u></h1>


                <Box
                    component="form"
                    sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                    noValidate
                    autoComplete="off"
                >
                    <TextField id="outlined-basic" label="Student Name" variant="outlined" fullWidth
                        value={name} onChange={(e) => setName(e.target.value)}
                    />

                    <TextField id="outlined-basic" label="Student Address" variant="outlined" fullWidth
                        value={address} onChange={(e) => setAddress(e.target.value)}
                    />
                    <Button variant="contained" onClick={handleClick} style={{ ButtonAlign: "center" }}>Submit</Button>
                </Box>

            </Paper>
            <Paper elevation={3} style={paperStyle}>
                {student.map((student) => (
                    <Paper
                        elevation={6}
                        style={{ margin: "10px", padding: "15px", textAlign: "left" }}
                        key={student.id}
                    >
                        <div>Name: {student.name}</div>
                        <div>Address: {student.address}</div>
                        <div>Id: {student.id}</div>
                    </Paper>
                ))}

            </Paper>
        </container>
    )
}

