import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import { Link } from '@mui/material';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';



function Preview() {
  return (
    <div style={{marginTop:'100px'}}>
      <Box component="section">
        <Paper elevation={3} sx={{ p: 2, textAlign: "center" }}>
          <h2>Name</h2>
          <h6> Job title</h6>
          <p><span>Location</span>|<span>Email</span>| <span>Phone</span></p>
          <p>
            <Link href={""}>GITHUB</Link>
            <Link href={""}>LINKEDIN</Link>
            <Link href={""}>POTFOLIO</Link>
          </p>
          < Divider sx={{ fontSize: '25px' }}>Summary</Divider>
          <p className='fs-5 text-start'> User summary </p>
          <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Education</Divider>
          <h5>User education</h5>
          <p><span>College</span> <span>University</span> <span>Year</span></p>
          <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>profession experiece</Divider>

          <h5>User job</h5>
          <p><span>Company</span> <span>Location</span> <span>Duration</span></p>
          <Divider sx={{ fontSize: '25px', marginBottom: '10px' }}>Skills</Divider>
          <Stack spacing={2} direction="row" sx={{flexWrap:"wrap",gap:'10px'}}>
          
            <Button variant="contained">User skill</Button>
            
          </Stack>

        </Paper>

      </Box>
    </div>
  )
}

export default Preview