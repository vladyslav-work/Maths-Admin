import React from "react";
import axios from "axios";
import './UploadAvatar.css'
import { ButtonGroup, Button } from "@mui/material";
import API_URL from "src/api";

export default function UploadAvatar(props) {
  const { avatar, setAvatar, userId } = props

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if(!file) return
    const formData = new FormData();
    formData.append('file', file);
    formData.append('avatar', avatar);
    formData.append('userId', userId);
    axios.post(`${API_URL}/api/teachers/upload`, formData)
      .then(response => {
        setAvatar(response.data?.avatar)
      })
      .catch(error => {
        console.error(error);
      });
  };

  const clearAvatar = (event) => {
    event.stopPropagation()
  }

  return (
    <div>
      <input
        accept="image/*"
        id="contained-button-file"
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileUpload}
      />
      <div className="avatar-label">
        <div className='avatar' style={{ backgroundImage: `url("${API_URL}${avatar}")`, display:'flex', justifyContent:'center',      alignItems:'center' }}>
          {!!avatar || 'No Logo Uploaded'}
        </div>
        <ButtonGroup aria-label="outlined primary button group">
          <Button variant="contained" style={{ fontFamily: 'Open Sans', minWidth: '90px' }} onClick={() => document.getElementById('contained-button-file').click()}>
            Upload
          </Button>
          <Button style={{ fontFamily: 'Open Sans', minWidth: '90px' }} onClick={clearAvatar}>
            Clear
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}