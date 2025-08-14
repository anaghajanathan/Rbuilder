import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';


const steps = ['Basic Information', 'Contact Details', 'Equation Details ', 'Work experience', 'Skill & Certifications', 'Review & Submit'];

function Steps() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

   const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

   const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

   const handleReset = () => {
    setActiveStep(0);
  };
  // render the content corresponding to array index
  const renderStepArrayContent=(stepCount)=>{
    switch(stepCount){
      case 0:return(
        <div>
          <h3>personal details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic-name" label="Full name" variant="standard" />
            <TextField id="standard-basic-job" label="Job title" variant="standard" />
            <TextField id="standard-basic-location" label="Location" variant="standard" />
          </div>
        </div>
      )

      case 1:return(
        <div>
          <h3>contact details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic-github" label="github" variant="standard" />
            <TextField id="standard-basic-linkedin" label="linkedin" variant="standard" />
            <TextField id="standard-basic-potfolio" label="potfolio" variant="standard" />
          </div>
        </div>
      )

      case 2:return(
        <div>
          <h3>Education details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic-cousre" label="cousre name" variant="standard" />
            <TextField id="standard-basic-college" label="college name" variant="standard" />
            <TextField id="standard-basic-university" label="university " variant="standard" />
          </div>
        </div>
      )

      case 3:return(
        <div>
          <h3>professional details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic-role" label="job or internship" variant="standard" />
            <TextField id="standard-basic-company" label=" company name" variant="standard" />
            <TextField id="standard-basic-clocation" label="" variant="standard" />
            <TextField id="standard-basic-duration" label="" variant="standard" />
          </div>
        </div>
      )

      case 4:return(
        <div>
          <h3>skills</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic-name" label="Full name" variant="standard" />
            <TextField id="standard-basic-job" label="Job title" variant="standard" />
            <TextField id="standard-basic-location" label="Location" variant="standard" />
          </div>
        </div>
      )

      case 5:return(
        <div>
          <h3>professional summary</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic-summary" label="write a short summary of yourself" variant="standard" 
            defaultVale={'Enthusiastic and self-motivated Web Developer with strong skills in HTML, CSS, JavaScript, and modern frameworks like React. Passionate about building responsive, user-friendly websites and web applications. Skilled at translating ideas into functional designs, writing clean and efficient code, and learning new technologies quickly. Committed to delivering high-quality solutions and contributing effectively to team projects.'} varient="standard"/>
          </div>
        </div>
      )
    }

  }


  return (
     <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {/* view of each step */}
          <box>
           {renderStepArrayContent(activeStep)}  
          </box>


          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  )
}

export default Steps