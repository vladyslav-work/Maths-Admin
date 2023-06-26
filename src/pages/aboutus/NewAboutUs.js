import { toast } from 'react-toastify';
import {
  Box,
  Button,
  ButtonGroup,
  ClickAwayListener,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import axios from 'axios';
import { SketchPicker } from 'react-color';
import FileBase from 'react-file-base64';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { MdCloudUpload } from 'react-icons/md';
import { API_URL } from '../../api';
import { useEffect } from 'react';
import Cookies from 'universal-cookie';
import showLoader from 'src/components/loader';
const cookies = new Cookies();

console.log(cookies);
function NewAboutUs() {
  const classes = useStyles();
  const navigate = useNavigate();
  const { id } = useParams();

  const [aboutData, setAboutData] = useState({
    // bannerText: '',
    // bannerColor: '#FF5733',
    // bannerImg: '',
    aboutImg: '',
    heading: '',
    subHeading: '',
    paragraph: '',
  });
  const [background2, setBackground2] = useState('');
  const [open, setOpen] = useState(false);

  const createAboutData = async () => {
    showLoader(true);
    await axios
      .post(`${API_URL}/api/about-us`, aboutData, {
        headers: {
          Authorization: cookies.get('TOKEN'),
        },
      })
      .then((res) => {
        // navigate('/aboutDatamonial');

        toast.success('About Us created successfully.');
      })
      .catch((err) => console.log(err));
    showLoader(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // if (aboutData.bannerText === '') {
    //   toast.error('Banner text is required');
    //   return;
    // }
    // if (aboutData.bannerColor === '') {
    //   toast.error('Banner Color is required');
    //   return;
    // }
    // if (aboutData.bannerImg === '') {
    //   toast.error('Banner Img is required');
    //   return;
    // }
    if (aboutData.aboutImg === '') {
      toast.error('About Img is required');
      return;
    }
    if (aboutData.heading === '') {
      toast.error('Heading is required');
      return;
    }
    if (aboutData.paragraph === '') {
      toast.error('Paragraph is required');
      return;
    }

    createAboutData(aboutData);
  };

  const back = (e) => {
    e.preventDefault();
    navigate(-1);
  };

  const getBase64FromUrl = async (url) => {
    return new Promise(async (resolve) => {
      const data = await fetch(url);
      const blob = await data.blob();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        const base64data = reader.result;
        return resolve(base64data);
      };
    });
  };

  useEffect(() => {
    fetch(`${API_URL}/api/about-us`, {
      method: 'GET',
    })
      .then((response) => response.json())
      .then(async (result) => {
        let data = {
          // bannerText: result.bannerText,
          // bannerColor: result.bannerColor,
          heading: result.heading,
          subHeading: result.subHeading,
          paragraph: result.paragraph,
        };

        // if (result?.bannerImg?.url) {
        //   data.bannerImg = await getBase64FromUrl(result?.bannerImg?.url);
        // }
        if (result?.aboutImg?.url) {
          data.aboutImg = await getBase64FromUrl(result?.aboutImg?.url);
        }

        setAboutData(data);
      })
      .catch((error) => console.log('error', error));
  }, [id]);

  return (
    <Container>
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ fontFamily: 'Open Sans', fontWeight: '600' }}>
          About Us
        </Typography>
      </Stack>
      <Box
        component="form"
        className={classes.form}
        onSubmit={handleSubmit}
        sx={{
          '& > :not(style)': { m: 1, width: '' },
        }}
      >
        {/* <TextField
          className={classes.formFields}
          value={aboutData.bannerText}
          onChange={(e) => setAboutData({ ...aboutData, bannerText: e.target.value })}
          label="Banner Text"
          type="text"
          margin="normal"
        />

        <div className={classes.textEditor} style={{ fontFamily: 'Open Sans' }}>
          Choose Color
          {open ? (
            <div style={{ display: '-webkit-box' }}>
              <SketchPicker
                color={background2}
                onChangeComplete={(color) => {
                  setBackground2(color.hex);
                }}
              />
              <ButtonGroup
                className={classes.buttons}
                aria-label="outlined primary button group"
                style={{ marginLeft: '10px' }}
              >
                <Button
                  onClick={(e) => {
                    setOpen(false);
                    setBackground2(aboutData.bannerColor);
                  }}
                  style={{ fontFamily: 'Open Sans', minWidth: '90px' }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={(e) => {
                    setOpen(false);
                    setAboutData({ ...aboutData, bannerColor: background2 });
                  }}
                  style={{ fontFamily: 'Open Sans', minWidth: '90px' }}
                >
                  Save
                </Button>
              </ButtonGroup>
            </div>
          ) : (
            <Button onClick={() => setOpen(true)}>
              <div
                style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: aboutData.bannerColor }}
              />
            </Button>
          )}
        </div> */}

        <Grid container spacing={2} md={12}>
          {/* <Grid item md={6} style={{ padding: 0 }}>
            Banner Image
            <div
              className={classes.formFields}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                border: '2px dashed #1475cf',
                borderRadius: '10px',
                height: '260px',
                width: '380px',
                marginInline: 0,
              }}
            >
              {aboutData?.bannerImg ? (
                <img src={aboutData?.bannerImg} width="200px" height="200px" alt="preview" />
              ) : (
                <MdCloudUpload color="#1475cf" size={60} />
              )}
              <div>
                <FileBase
                  type="file"
                  id="images"
                  accept="image/*"
                  required
                  multiple={false}
                  onDone={({ base64 }) => setAboutData({ ...aboutData, bannerImg: base64 })}
                />
              </div>
            </div>
          </Grid> */}
          <Grid item md={6} style={{ padding: 0 }}>
            About Image
            <div
              className={classes.formFields}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                border: '2px dashed #1475cf',
                borderRadius: '10px',
                height: '260px',
                width: '380px',
                marginInline: 0,
              }}
            >
              {aboutData?.aboutImg ? (
                <img src={aboutData?.aboutImg} width="200px" height="200px" alt="preview" />
              ) : (
                <MdCloudUpload color="#1475cf" size={60} />
              )}
              <div>
                <FileBase
                  type="file"
                  id="images"
                  accept="image/*"
                  required
                  multiple={false}
                  onDone={({ base64 }) => setAboutData({ ...aboutData, aboutImg: base64 })}
                />
              </div>
            </div>
          </Grid>
        </Grid>

        <TextField
          className={classes.formFields}
          value={aboutData.heading}
          onChange={(e) => setAboutData({ ...aboutData, heading: e.target.value })}
          label="Heading"
          type="text"
          margin="normal"
        />
        <TextField
          className={classes.formFields}
          value={aboutData.subHeading}
          onChange={(e) => setAboutData({ ...aboutData, subHeading: e.target.value })}
          label="Sub Heading"
          type="text"
          margin="normal"
        />
        <TextField
          className={classes.formFields}
          value={aboutData.paragraph}
          onChange={(e) => setAboutData({ ...aboutData, paragraph: e.target.value })}
          label="Paragraph"
          type="text"
          margin="normal"
          multiline
          rows={6}
        />
        <ButtonGroup className={classes.buttons} aria-label="outlined primary button group">
          <Button onClick={(e) => back(e)} style={{ fontFamily: 'Open Sans', minWidth: '90px' }}>
            Back
          </Button>
          <Button variant="contained" type="submit" style={{ fontFamily: 'Open Sans', minWidth: '90px' }}>
            Publish
          </Button>
        </ButtonGroup>
      </Box>
    </Container>
  );
}

export default NewAboutUs;

const useStyles = makeStyles((theme) =>
  createStyles({
    form: {
      display: 'flex',
      flexWrap: 'wrap',
    },
    formFields: {
      flexBasis: '45%',
      margin: '10px',
      [theme.breakpoints.down('sm')]: {
        flexBasis: '90%',
      },
    },
    textEditor: {
      flexBasis: '91.5%',
      [theme.breakpoints.down('sm')]: {
        flexBasis: '90%',
      },
    },
    buttons: {
      flexBasis: '91.5%',
      justifyContent: 'flex-end',
    },
  })
);
