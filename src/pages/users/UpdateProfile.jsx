import { toast } from 'react-toastify';
import {
  Box,
  Button,
  ButtonGroup,
  Container,
  Select,
  Stack,
  TextField,
  Typography,
  MenuItem,
  FormControl,
  InputLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  FormLabel,
  Slider,
  TextareaAutosize,
  FormHelperText,
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { API_URL } from '../../api';
import showLoader from 'src/components/loader';
import { useDispatch, useSelector } from 'react-redux';
import PriceSlider from 'src/components/PriceSlider';
import DistanceSlider from 'src/components/DistanceSlider';
import UploadAvatar from 'src/components/UploadAvatar/UploadAvatar';
import { fetchProfiles } from 'src/store/data/dataAsyncThunks';
import PlaceSelect from 'src/components/PostcodeSelect/PostcodeSelect';

function UpdateProfile() {
  const classes = useStyles();
  const { id: userId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { users, profiles } = useSelector((state) => state.data);
  const profile = profiles.find((p) => p.user === userId);

  const [level, setLevel] = useState({
    '7+/11+': false,
    Primary: false,
    Secondary: false,
    GCSE: false,
    'A-Level': false,
    'Degree/Adult': false,
  });
  const [price, setPrice] = useState([0, 100]);
  const [online, setOnline] = useState(false);
  const [faceToFace, setFaceToFace] = useState(false);
  const [distance, setDistance] = useState(3);
  const [title, setTitle] = useState('');
  const [avatar, setAvatar] = useState('');
  const [about, setAbout] = useState('');
  const [gender, setGender] = useState(-1);
  const [links, setLinks] = useState({
    faceBook: null,
    website: null,
    twitter: null,
    instagram: null,
    linkedin: null,
  });
  const [qualifications, setQualifications] = useState({
    Degree: -1,
    'Qualified Teacher': -1,
    'Enhanced DBS': -1,
    Examiner: -1,
    Student: -1,
    'A-level Student': -1,
  });
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [count, setCount] = useState(0);
  const [isAgency, setIsAgency] = useState(-1);
  const [publish, setPublish] = useState(-1);
  const [exam, setExam] = useState({ AQA: false, OCR: false, Edexcel: false, WJEC: false, CCEA: false, Other: false });
  const [latitude, setLatitude] = useState(-1);
  const [longitude, setLongitude] = useState(-1);
  const [postcode, setPostcode] = useState(null);
  const [status, setStatus] = useState(-2); // -1:draft, 0:submitted, 1:approved, 2:deleted

  useEffect(() => {
    if (profile) {
      setLevel(profile.level);
      setPrice(profile.price);
      setOnline(profile.online);
      setFaceToFace(profile.faceToFace);
      setDistance(profile.distance);
      setTitle(profile.title);
      setAvatar(profile.avatar);
      setAbout(profile.about);
      setGender(profile.gender);
      setLinks({...links, ...profile.links});
      setQualifications(profile.qualifications);
      setPhone(profile.phone);
      setEmail(profile.email);
      setCount(profile.count);
      setIsAgency(profile.isAgency);
      setPublish(profile.publish);
      setExam(profile.exam);
      setLatitude(profile.latitude);
      setLongitude(profile.longitude);
      setPostcode(profile.postcode);
      setStatus(profile.status);
    }
  }, [profile]);

  const UpdateProfileStatus = async () => {
    showLoader(true);

    const newProfile = {
      level,
      price,
      online,
      faceToFace,
      distance,
      title,
      avatar,
      about,
      gender,
      qualifications,
      phone,
      email,
      count,
      isAgency,
      links,
      publish,
      exam,
      postcode,
      latitude,
      longitude,
      location,
      user: userId,
      status,
    };
    try {
      const response = await axios.put(`${API_URL}/api/teachers/`, newProfile);
      dispatch(fetchProfiles());
      toast.success('Data of the user updated successfully.');
      navigate('/user');
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Profile Submit Failed.');
    }
    showLoader(false);
  };

  const checkLinks = () => {
    console.log(links);
    if(links.faceBook === '') {
      toast.error('please input FaceBook link')
      return false
    }
    if(links.instagram === '') {
      toast.error('please input Instagram link')
      return false
    }
    if(links.linkedin === '') {
      toast.error('please input Linkedin link')
      return false
    }
    if(links.twitter === '') {
      toast.error('please input X link')
      return false
    }
    if(links.website === '') {
      toast.error('please input Website link')
      return false
    }
    return true
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (faceToFace && !postcode) return toast.error('Please enter postcode.');
    if (1000 - about.length < 0) return toast.error('"About" must be less than 1000 characters');
    if (!checkLinks()) return;
    UpdateProfileStatus();
  };

  const back = (e) => {
    e.preventDefault();
    navigate('/user');
  };

  const formLabel = (label, subLabel = '') => (
    <FormLabel style={{ color: 'black', marginBottom: '0.5rem' }}>
      <strong>{label}</strong> {subLabel && `: ${subLabel}`}
    </FormLabel>
  );

  const handleLink = (linkName, value) => {
    if (value) {
      setLinks({ ...links, [linkName]: '' });
    } else {
      setLinks({ ...links, [linkName]: null });
    }
  };

  return (
    <Container>
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ fontFamily: 'Open Sans', fontWeight: '600' }}>
          Update Profile
        </Typography>
      </Stack>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          '& > :not(style)': { m: 1 },
        }}
        fullWidth
      >
        <FormGroup fullWidth>
          <FormLabel style={{ color: 'black' }}>
            <strong>Maths Level</strong>
          </FormLabel>
          <FormControlLabel
            control={
              <Checkbox
                checked={level['7+/11+']}
                onChange={(e) => setLevel({ ...level, '7+/11+': e.target.checked })}
              />
            }
            label="Maths( 7+/11+ )"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={level['Primary']}
                onChange={(e) => setLevel({ ...level, Primary: e.target.checked })}
              />
            }
            label="Maths( Primary )"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={level['Secondary']}
                onChange={(e) => setLevel({ ...level, Secondary: e.target.checked })}
              />
            }
            label="Maths( Secondary )"
          />
          <FormControlLabel
            control={
              <Checkbox checked={level['GCSE']} onChange={(e) => setLevel({ ...level, GCSE: e.target.checked })} />
            }
            label="Maths( GCSE )"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={level['A-Level']}
                onChange={(e) => setLevel({ ...level, 'A-Level': e.target.checked })}
              />
            }
            label="Maths( A-Level )"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={level['Degree/Adult']}
                onChange={(e) => setLevel({ ...level, 'Degree/Adult': e.target.checked })}
              />
            }
            label="Maths( Degree/Adult )"
          />
        </FormGroup>
        <FormGroup fullWidth>
          <FormLabel style={{ color: 'black' }}>
            <strong>Exam Board</strong>
          </FormLabel>
          <FormControlLabel
            control={<Checkbox checked={level['AQA']} onChange={(e) => setExam({ ...level, AQA: e.target.checked })} />}
            label="AQA"
          />
          <FormControlLabel
            control={<Checkbox checked={level['OCR']} onChange={(e) => setExam({ ...level, OCR: e.target.checked })} />}
            label="OCR"
          />
          <FormControlLabel
            control={
              <Checkbox checked={level['Edexcel']} onChange={(e) => setExam({ ...level, Edexcel: e.target.checked })} />
            }
            label="Edexcel"
          />
          <FormControlLabel
            control={
              <Checkbox checked={level['WJEC']} onChange={(e) => setExam({ ...level, WJEC: e.target.checked })} />
            }
            label="WJEC"
          />
          <FormControlLabel
            control={
              <Checkbox checked={level['CCEA']} onChange={(e) => setExam({ ...level, CCEA: e.target.checked })} />
            }
            label="CCEA"
          />
          <FormControlLabel
            control={
              <Checkbox checked={level['Other']} onChange={(e) => setExam({ ...level, Other: e.target.checked })} />
            }
            label="Other"
          />
        </FormGroup>
        <PriceSlider price={price} setPrice={setPrice} />
        <FormControl style={{ marginTop: '1rem' }} fullWidth>
          {formLabel('Private tutoring options')}
          <FormGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            style={{ justifyContent: 'flex-start' }}
          >
            <FormControlLabel
              control={<Checkbox checked={online} onChange={(e) => setOnline(e.target.checked)} />}
              label="Online"
            />
            <FormControlLabel
              control={<Checkbox checked={faceToFace} onChange={(e) => setFaceToFace(e.target.checked)} />}
              label="Face to face"
            />
          </FormGroup>
        </FormControl>
        {faceToFace && (
          <>
            <FormControl fullWidth>
              {formLabel('Postcode', postcode)}
              <PlaceSelect
                onChange={(e) => {
                  if (!e.target.value) return;
                  setLatitude(e.target.value.latitude);
                  setLongitude(e.target.value.longitude);
                  setPostcode(e.target.value.postcode);
                }}
              />
            </FormControl>
            <DistanceSlider distance={distance} setDistance={setDistance} />
          </>
        )}
        <FormControl className={classes.formFields} fullWidth>
          {formLabel('Agency or Private')}
          <Select labelId="status-select" value={isAgency} onChange={(e) => setIsAgency(parseInt(e.target.value))}>
            <MenuItem value={-1}>Not Answered</MenuItem>
            <MenuItem value={0}>Private</MenuItem>
            <MenuItem value={1}>Agency</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth>
          {formLabel('Title')}
          <TextField value={title} onChange={(e) => setTitle(e.target.value)} type="text" margin="none" fullWidth />
        </FormControl>
        <FormControl fullWidth style={{ display: 'flex', justifyContent: 'center', flexDirection: 'row' }}>
          <div style={{ height: '200px', width: '200px' }}>
            <UploadAvatar avatar={avatar} setAvatar={setAvatar} userId={userId} />
          </div>
        </FormControl>
        <FormControl fullWidth>
          {formLabel('About')}
          <TextareaAutosize
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            type="text"
            margin="none"
            fullWidth
            minRows={3}
            style={{resize: 'vertical', borderColor: 1000 - about.length < 0 ? 'red' : 'lightgray', borderRadius: '5px', fontSize: "10pt"}}
          />
          <FormHelperText error={1000 - about.length < 0}>{1000 - about.length + ' characters left'}</FormHelperText>
        </FormControl>
        <FormControl className={classes.formFields} fullWidth>
          {formLabel('Gender')}
          <Select labelId="status-select" value={gender} onChange={(e) => setGender(parseInt(e.target.value))}>
            <MenuItem value={-1}>Not Selected</MenuItem>
            <MenuItem value={0}>Male</MenuItem>
            <MenuItem value={1}>Female</MenuItem>
            <MenuItem value={2}>Other</MenuItem>
          </Select>
        </FormControl>
        <FormControl style={{ marginTop: '1rem' }} fullWidth>
          {formLabel('Social Links')}
          <FormGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            style={{ justifyContent: 'space-between' }}
          >
            <div style={{ display: 'flex', width: '100%' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={links.faceBook !== null}
                    onChange={(e) => handleLink('faceBook', e.target.checked)}
                  />
                }
                label="FaceBook"
                style={{ width: '100px' }}
              />
              {links.faceBook !== null && (
                <TextField
                  value={links.faceBook}
                  onChange={(e) => setLinks({ ...links, faceBook: e.target.value })}
                  type="text"
                  style={{ flex: 1 }}
                  size="small"
                />
              )}
            </div>
            <div style={{ display: 'flex', width: '100%' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={links.linkedin !== null}
                    onChange={(e) => handleLink('linkedin', e.target.checked)}
                  />
                }
                label="Linkedin"
                style={{ width: '100px' }}
              />
              {links.linkedin !== null && (
                <TextField
                  value={links.linkedin}
                  onChange={(e) => setLinks({ ...links, linkedin: e.target.value })}
                  type="text"
                  size="small"
                  style={{ flex: 1 }}
                />
              )}
            </div>
            <div style={{ display: 'flex', width: '100%' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={links.twitter !== null}
                    onChange={(e) => handleLink('twitter', e.target.checked)}
                  />
                }
                label="X"
                style={{ width: '100px' }}
              />
              {links.twitter !== null && (
                <TextField
                  value={links.twitter}
                  onChange={(e) => setLinks({ ...links, twitter: e.target.value })}
                  type="text"
                  size="small"
                  style={{ flex: 1 }}
                />
              )}
            </div>
            <div style={{ display: 'flex', width: '100%' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={links.instagram !== null}
                    onChange={(e) => handleLink('instagram', e.target.checked)}
                  />
                }
                label="Instagram"
                style={{ width: '100px' }}
              />
              {links.instagram !== null && (
                <TextField
                  value={links.instagram}
                  onChange={(e) => setLinks({ ...links, instagram: e.target.value })}
                  type="text"
                  size="small"
                  style={{ flex: 1 }}
                />
              )}
            </div>
            <div style={{ display: 'flex', width: '100%' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={links.website !== null}
                    onChange={(e) => handleLink('website', e.target.checked)}
                  />
                }
                label="Website"
                style={{ width: '100px' }}
              />
              {links.website !== null && (
                <TextField
                  value={links.website}
                  onChange={(e) => setLinks({ ...links, website: e.target.value })}
                  type="text"
                  size="small"
                  style={{ flex: 1 }}
                />
              )}
            </div>
          </FormGroup>
        </FormControl>
        <FormControl style={{ marginTop: '1rem' }} fullWidth>
          {formLabel('Qualifications')}
          <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
            <InputLabel id="status-select">Degree</InputLabel>
            <Select
              labelId="status-select"
              value={qualifications.Degree}
              label="Degree"
              onChange={(e) => setQualifications({ ...qualifications, Degree: parseInt(e.target.value) })}
            >
              <MenuItem value={-1}>Not Answered</MenuItem>
              <MenuItem value={0}>No</MenuItem>
              <MenuItem value={1}>Yes</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
            <InputLabel id="status-select">Qualified Teacher</InputLabel>
            <Select
              labelId="status-select"
              value={qualifications['Qualified Teacher']}
              label="Qualified Teacher"
              onChange={(e) => setQualifications({ ...qualifications, 'Qualified Teacher': parseInt(e.target.value) })}
            >
              <MenuItem value={-1}>Not Answered</MenuItem>
              <MenuItem value={0}>No</MenuItem>
              <MenuItem value={1}>Yes</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
            <InputLabel id="status-select">Enhanced DBS</InputLabel>
            <Select
              labelId="status-select"
              value={qualifications['Enhanced DBS']}
              label="Enhanced DBS"
              onChange={(e) => setQualifications({ ...qualifications, 'Enhanced DBS': parseInt(e.target.value) })}
            >
              <MenuItem value={-1}>Not Answered</MenuItem>
              <MenuItem value={0}>No</MenuItem>
              <MenuItem value={1}>Yes</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
            <InputLabel id="status-select">Examiner</InputLabel>
            <Select
              labelId="status-select"
              value={qualifications.Examiner}
              label="Examiner"
              onChange={(e) => setQualifications({ ...qualifications, Examiner: parseInt(e.target.value) })}
            >
              <MenuItem value={-1}>Not Answered</MenuItem>
              <MenuItem value={0}>No</MenuItem>
              <MenuItem value={1}>Yes</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
            <InputLabel id="status-select">Student</InputLabel>
            <Select
              labelId="status-select"
              value={qualifications.Student}
              label="Student"
              onChange={(e) => setQualifications({ ...qualifications, Student: parseInt(e.target.value) })}
            >
              <MenuItem value={-1}>Not Answered</MenuItem>
              <MenuItem value={0}>No</MenuItem>
              <MenuItem value={1}>Yes</MenuItem>
            </Select>
          </FormControl>
          {qualifications.Student > 0 && (
            <>
              <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
                <InputLabel id="status-select">A-level Student</InputLabel>
                <Select
                  labelId="status-select"
                  value={qualifications['A-level Student']}
                  label="A-level Student"
                  onChange={(e) =>
                    setQualifications({ ...qualifications, 'A-level Student': parseInt(e.target.value) })
                  }
                >
                  <MenuItem value={-1}>Not Answered</MenuItem>
                  <MenuItem value={0}>No</MenuItem>
                  <MenuItem value={1}>Yes</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth style={{ marginBottom: '0.5rem' }}>
                <InputLabel id="status-select">University Student</InputLabel>
                <Select
                  labelId="status-select"
                  value={qualifications['A-level Student']}
                  label="University Student"
                  onChange={(e) =>
                    setQualifications({ ...qualifications, 'A-level Student': parseInt(e.target.value) })
                  }
                >
                  <MenuItem value={-1}>Not Answered</MenuItem>
                  <MenuItem value={0}>Yes</MenuItem>
                  <MenuItem value={1}>No</MenuItem>
                </Select>
              </FormControl>
            </>
          )}
        </FormControl>
        <FormControl fullWidth>
          {formLabel('Email')}
          <TextField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            margin="none"
            multiline
            fullWidth
          />
        </FormControl>
        <FormControl fullWidth>
          {formLabel('Phone')}
          <TextField
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="text"
            margin="none"
            multiline
            fullWidth
          />
        </FormControl>
        <FormControl className={classes.formFields} fullWidth>
          {formLabel('Allow to Publish')}
          <Select labelId="status-select" value={publish} onChange={(e) => setPublish(parseInt(e.target.value))}>
            <MenuItem value={-1}>Not Answered</MenuItem>
            <MenuItem value={0}>No</MenuItem>
            <MenuItem value={1}>Yes</MenuItem>
          </Select>
        </FormControl>
        <FormControl className={classes.formFields} fullWidth>
          {formLabel('Status')}
          <Select labelId="status-select" value={status} onChange={(e) => setStatus(parseInt(e.target.value))}>
            <MenuItem value={-2}>No Profile</MenuItem>
            <MenuItem value={-1}>Draft</MenuItem>
            <MenuItem value={0}>Submitted</MenuItem>
            <MenuItem value={1}>Approved</MenuItem>
            <MenuItem value={2}>Deactivated</MenuItem>
          </Select>
        </FormControl>
        <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
          <ButtonGroup className={classes.buttons} aria-label="outlined primary button group">
            <Button onClick={(e) => back(e)} style={{ fontFamily: 'Open Sans', minWidth: '90px' }}>
              Back
            </Button>
            <Button variant="contained" type="submit" style={{ fontFamily: 'Open Sans', minWidth: '90px' }}>
              Submit
            </Button>
          </ButtonGroup>
        </div>
      </Box>
    </Container>
  );
}

export default UpdateProfile;

const useStyles = makeStyles((theme) =>
  createStyles({
    formFields: {
      flexBasis: '45%',
      margin: '10px',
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
